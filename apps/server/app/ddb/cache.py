from app.ddb.client import ddb_resource

CACHE_TABLE = "FitMindCache"

def cache_table():
    return ddb_resource().Table(CACHE_TABLE)