#!/usr/bin/env python3
import os
import shutil
import sys

def cleanup():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    workspace_root = os.path.abspath(os.path.join(script_dir, "../../../.."))
    
    print(f"Searching for .stitch directories and mock files in {workspace_root}...")
    
    for root, dirs, files in os.walk(workspace_root):
        # Clean up .stitch directories
        if '.stitch' in dirs:
            stitch_dir = os.path.join(root, '.stitch')
            print(f"Cleaning up {stitch_dir}...")
            shutil.rmtree(stitch_dir)
            dirs.remove('.stitch')
            
        # Clean up mock files
        for filename in files:
            if filename.startswith('Mock') and (filename.endswith('.jsx') or filename.endswith('.tsx')):
                mock_file = os.path.join(root, filename)
                print(f"Cleaning up mock file {mock_file}...")
                os.remove(mock_file)

if __name__ == "__main__":
    cleanup()
