# GET /users API Test Plan

## Application Overview

Test the JSONPlaceholder users collection endpoint, GET https://jsonplaceholder.typicode.com/users, based on the endpoint shown in tests/demo.spec.ts. The plan covers the default collection response and the username query filter, using independent HTTP requests and a fresh/stateless starting state for every scenario. No browser UI or authentication is assumed. The collection contract observed in this repository is HTTP 200 with JSON, ten users with unique numeric IDs, and user records containing id, name, username, email, address, phone, website, and company. For filters, an existing username should return its matching user, while a non-matching username should return an empty array. Success requires all stated status, header, and payload expectations to pass; any mismatch, invalid payload shape, or unexpected server error is a failure.

## Test Scenarios

### 1. Users collection GET endpoint

**Seed:** `tests/seed.spec.ts`

#### 1.1. GET /users returns the full user collection

**File:** `tests/api/users-get-plan.spec.ts`

**Steps:**
  1. Starting from a fresh API request context, send GET https://jsonplaceholder.typicode.com/users with no query parameters.
    - expect: The response status is 200.
    - expect: The response Content-Type indicates JSON.
    - expect: The response body is a JSON array containing exactly 10 user records.
    - expect: Every user has a numeric id, and all IDs are unique.
  2. Inspect each record in the response array.
    - expect: Each record contains id, name, username, email, address, phone, website, and company.
    - expect: id is numeric; name, username, email, phone, and website are strings; address and company are objects.
    - expect: No record is null or missing any required field.

#### 1.2. GET /users returns the expected known user fields

**File:** `tests/api/users-get-plan.spec.ts`

**Steps:**
  1. Send GET https://jsonplaceholder.typicode.com/users and locate the record with id 1.
    - expect: A record with id 1 is present.
    - expect: The record matches the known fixture values: name Leanne Graham, username Bret, email Sincere@april.biz, address.city Gwenborough, and company.name Romaguera-Crona.
    - expect: The response remains a collection array; the endpoint does not return a single object for the unfiltered request.

#### 1.3. GET /users filters by an existing username

**File:** `tests/api/users-get-plan.spec.ts`

**Steps:**
  1. Send GET https://jsonplaceholder.typicode.com/users?username=Bret (or pass username=Bret as a query parameter).
    - expect: The response status is 200 and Content-Type indicates JSON.
    - expect: The response body is an array containing exactly one record.
    - expect: The record has id 1, name Leanne Graham, and username Bret.
    - expect: Every returned record satisfies the requested username filter.

#### 1.4. GET /users returns an empty collection for a username with no match

**File:** `tests/api/users-get-plan.spec.ts`

**Steps:**
  1. Send GET https://jsonplaceholder.typicode.com/users with username=NoSuchUserForApiTest as a query parameter.
    - expect: The response status is 200 and Content-Type indicates JSON.
    - expect: The response body is an empty JSON array, not null or an error object.
    - expect: The request does not return unrelated user records.

#### 1.5. GET /users encodes query parameter values safely

**File:** `tests/api/users-get-plan.spec.ts`

**Steps:**
  1. Send GET https://jsonplaceholder.typicode.com/users with the username query value Bret encoded through the HTTP client's query-parameter option.
    - expect: The request is accepted and returns HTTP 200 with JSON.
    - expect: The response matches the result of sending the equivalent properly URL-encoded username=Bret query.
    - expect: The response contains only the matching user.

#### 1.6. GET /users response stays valid across independent repeated requests

**File:** `tests/api/users-get-plan.spec.ts`

**Steps:**
  1. From a fresh request context, send GET https://jsonplaceholder.typicode.com/users twice as separate requests.
    - expect: Both requests return HTTP 200 with JSON arrays containing the expected collection.
    - expect: Both responses have the same set of user IDs and the same collection size.
    - expect: Neither request changes the result of the other; no stateful mutation is observed.
