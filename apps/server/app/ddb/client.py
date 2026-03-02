import boto3
from app.core.config import settings

def ddb_resource():
    kwargs = {"region_name": settings.aws_region}
    if settings.ddb_endpoint_url:
        kwargs["endpoint_url"] = settings.ddb_endpoint_url
    return boto3.resource("dynamodb", **kwargs)