import sys
import os

# Add your project directory to the path
project_home = '/home/prochoicecom/myflaskapp'
if project_home not in sys.path:
    sys.path.insert(0, project_home)

# Import your Flask app
from app import app as application  # Change 'app' to your main file name