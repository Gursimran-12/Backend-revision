# MongoDB Fundamentals – Backend Revision

## Overview
This folder contains topic-wise MongoDB revision notes and practical MongoDB
Shell commands. Each text file covers a separate topic.

## Files

| File | Topic |
|---|---|
| `database-and-collection.txt` | Database and collection basics |
| `insert-and-read.txt` | Insert and read documents |
| `comparison-operators.txt` | Comparison operators |
| `logical-operators.txt` | Logical operators |
| `crud-operations.txt` | CRUD operations |
| `update-operators.txt` | Update operators |
| `query-filtering.txt` | Query filtering |
| `sorting-limit-skip-pagination.txt` | Sorting and pagination |
| `delete-operations.txt` | Delete operations |

## Requirements
- MongoDB Shell (`mongosh`)
- MongoDB Atlas cluster, or a running local MongoDB Server
- VS Code or another text editor

## How to Execute the Commands

1. Open Command Prompt or the VS Code integrated terminal.
2. Connect to MongoDB:

   ```bash
   mongosh "YOUR_ATLAS_CONNECTION_STRING"
   ```

3. Select the practice database:

   ```javascript
   use collegeDB
   ```

4. Open a topic `.txt` file.
5. Copy its commands and paste them into the active `mongosh` session.
6. Execute commands topic by topic.

## Purpose
To revise MongoDB fundamentals and practice database operations using
MongoDB Shell.
