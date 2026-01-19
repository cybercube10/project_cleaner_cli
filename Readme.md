# Error Reproducer CLI

## Overview
Error Reproducer CLI is a small command-line utility designed to reproduce and analyze **intermittent API failures** and **response time variability** observed during backend development.

In real-world systems, identical HTTP requests may sometimes succeed and sometimes fail (like HTTP 500), even when sent sequentially. This tool automates repeated API calls, measures latency, and summarizes results to make such issues easier to observe.

---

## Problem Statement
While working with backend APIs, I encountered scenarios where the same request behaved inconsistently across multiple attempts. Manually reproducing these failures was time-consuming.

This tool was built to:
- Reproduce intermittent API failures
- Measure response latency
- Identify slow or failed requests
- Provide a concise summary for debugging purposes

---

## Features
- Command-line interface for simplicity and speed
- Repeated invocation of a given API endpoint
- Response time measurement for each request
- Success and failure tracking
- Identification of the slowest request
- Average response time calculation
- Human-readable summary report

---

![output demo screenshot ](image.png)


## How to Run

### Prerequisites
- Node.js (v18 or later)

### Installation
```bash
npm install


### Usage
node src/app.js <url> --count <number_of_requests>

### Example

node src/app.js https://github.com/cybercube10 --count 5

### Design Decisions

->The tool is implemented as a CLI utility to keep it lightweight and easy to integrate into debugging workflows.

->Response latency is measured by capturing timestamps immediately before and after each HTTP request

->Results are aggregated and show simplfied stats

-> This does not handle stress testing