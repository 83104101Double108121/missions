## C1  How would you prove that our Xero API connection is working before checking invoices?

1. I would simply use a `curl` command to hit a basic endpoint like /Organization and check the HTTP status code.
If I get a 200 OK: It’s the perfect proof. It means the network is through, the server is responding, and the request was accepted.
Even if I get a 401 or 403: It still proves the connection is working—it just means the credentials need to be updated. 

## C2 If /connections works but GET /Invoices fails, what would you check

1.  Read the Error Response: It’s the fastest way. It will likely say 'Unauthorized' or 'Missing Parameter'.
2.  Based on the error message, I will first check if any required parameters are missing. Then I will check the documentation. I find out that this specific request requires certain parameters, such as passing an ID.

## C3 What endpoint would you call to check invoices?
1. I would call the `Invoices` endpoint

## C4 How would you check one specific invoice?
1. To check a specific invoice use the GET `/Invoices/{InvoiceID}` or `GET /Invoices/{InvoiceNumber}`

## C5  If the invoice API returns 429, how should the backend handle it
Based on the Xero documentation(https://developer.xero.com/faq/limits#rate-limits), a 429 error means we exceeded one of their specific limits (5 concurrent, 60/min, 5000/day, or 10,000 app/min). To handle this, the backend should:

1. **Monitor the Remaining Limit Headers**: Every successful API response contains headers like `X-MinLimit-Remaining`, `X-DayLimit-Remaining`, and `X-AppMinLimit-Remaining`. The backend should read these values proactively to track how many requests we have left.
2. **Implement Throttling and Delays**: If these headers drop close to zero or if we hit a 429, the backend must instantly reduce the query frequency. We can introduce a short delay (`sleep`) between requests to respect the 60 calls per minute limit.
3. **Use a Task Queue for Distribution**: Instead of blasting all requests simultaneously, we should push background sync tasks into a job queue (like Redis) to spread the API traffic evenly and keep concurrent requests under 5.