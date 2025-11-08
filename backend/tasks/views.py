from typing import Any, Optional
from django.shortcuts import get_object_or_404
from rest_framework import status, viewsets
from rest_framework.request import Request
from rest_framework.response import Response

from .models import Task
from .serializers import TaskSerializer


class TaskViewSet(viewsets.ViewSet):
	"""
	DRF ViewSet (not ModelViewSet) implementing:
	- GET /tasks/
	- POST /tasks/
	- GET /tasks/{id}/
	- PUT /tasks/{id}/
	- PATCH /tasks/{id}/ (toggle completed only)
	- DELETE /tasks/{id}/
	"""

	def list(self, request: Request) -> Response:
		tasks = Task.objects.order_by("-created_at")
		serializer = TaskSerializer(tasks, many=True)
		return Response(serializer.data)

	def create(self, request: Request) -> Response:
		serializer = TaskSerializer(data=request.data)
		if serializer.is_valid():
			task = serializer.save()
			return Response(TaskSerializer(task).data, status=status.HTTP_201_CREATED)
		return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

	def retrieve(self, request: Request, pk: Optional[str] = None) -> Response:
		task = get_object_or_404(Task, pk=pk)
		serializer = TaskSerializer(task)
		return Response(serializer.data)

	def update(self, request: Request, pk: Optional[str] = None) -> Response:
		"""
		PUT: Update title and description. 'completed' is ignored in PUT.
		"""
		task = get_object_or_404(Task, pk=pk)
		data: dict[str, Any] = {
			"title": request.data.get("title", task.title),
			"description": request.data.get("description", task.description),
			# explicitly ignore 'completed' in full update
			"completed": task.completed,
		}
		serializer = TaskSerializer(task, data=data)
		if serializer.is_valid():
			serializer.save()
			return Response(serializer.data)
		return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

	def partial_update(self, request: Request, pk: Optional[str] = None) -> Response:
		"""
		PATCH: Toggle 'completed' only. Ignores other fields if provided.
		"""
		task = get_object_or_404(Task, pk=pk)
		if "completed" not in request.data:
			return Response(
				{"detail": "Only 'completed' field can be patched."},
				status=status.HTTP_400_BAD_REQUEST,
			)
		serializer = TaskSerializer(task, data={"completed": request.data.get("completed")}, partial=True)
		if serializer.is_valid():
			serializer.save()
			return Response(serializer.data)
		return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

	def destroy(self, request: Request, pk: Optional[str] = None) -> Response:
		task = get_object_or_404(Task, pk=pk)
		task.delete()
		return Response(status=status.HTTP_204_NO_CONTENT)


