import os

# dirs
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(BASE_DIR)

UPLOAD_DIR = os.path.join(ROOT_DIR, "upload")
DATA_DIR   = os.path.join(ROOT_DIR, "data")
INDEX_DIR  = os.path.join(DATA_DIR, "index")

# files
GRAPH_JSON = os.path.join(DATA_DIR, "graph.json")

# toggles
ENABLE_EMBEDDINGS = True  # set False if you don't want CLIP now
EMBED_MODEL_NAME  = "clip-ViT-B-32"  # sentence-transformers model

# clustering
N_CLUSTERS = 4  # for KMeans (visual clusters)
