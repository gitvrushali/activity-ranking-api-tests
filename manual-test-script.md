# -----------------------Manual Test-------------------------------

**Feature:** Activity Ranking API – City-Based Weather Forecast Integration with Search Suggestions

## Test Case ID: TC_001
**Test Case Title:** Validate city search with autocomplete and 7-day activity ranking based on weather(Happy Path)

### Preconditions
1. Application is deployed and accessible.
2. Internet connectivity is available.
3. Open-Meteo API is reachable.
4. Test environment has city list loaded for autocomplete.
5. System date and time are correct.

### Test Steps 

#### Step 1: Open application
- **Action:** Navigate to the application URL.
- **Expected Result:** Home page loads successfully. Search box visible. No errors shown.

#### Step 2: Type partial city name
- **Action:** Type `ind` in the search box.
- **Expected Result:** Autocomplete suggestions appear containing valid city names (India ,Indonesia). No duplicates.

#### Step 3: Select a city
- **Action:** Click on `India`.
- **Expected Result:** Search box auto-filled. Autocomplete dropdown closes. Activity ranking request triggered. Loading indicator displayed.

#### Step 4: Verify activity ranking response
- **Action:** Wait for results.
- **Expected Result:** 7 days displayed, each day shows:
  - Date
  - Activities
  - Rank (1–10)
  - Reasoning text
- Activities grouped per day and sorted by rank (highest first). No missing/duplicate days.

#### Step 5: Validate ranking logic
- **Action:** Review activity rankings for snowy city.
- **Expected Result:** Skiing ranked higher on snowy days. Indoor Sightseeing higher on cold/rainy days. Reasoning text matches weather.

#### Step 6: Refresh and repeat
- **Action:** Refresh page and repeat search.
- **Expected Result:** Rankings consistent. Dates correct. No random changes.

# Edge Case Manual Test Cases

## TC_EDGE_001 – Invalid City Name

**Precondition:** Application loaded, search box visible  

**Steps:**
1. Click inside the search box  
2. Type `qrsfgty`  

**Expected Result:**
- No city suggestions displayed  
- Message shown: **“No cities found”**
- No activity-ranking API request is triggered  
- No console or UI errors 

______

## TC_EDGE_002 – Empty Input Submission

**Precondition:** Application loaded  

**Steps:**
1. Click inside the search box  
2. Do not type anything  
3. Press **Enter** or click **Search**  

**Expected Result:**
- No suggestions displayed  
- Validation message shown (ex. **“Please enter a city name”**)  
- No backend API call triggered  

_______

## TC_EDGE_003 – Special Characters Only

**Precondition:** Application loaded  

**Steps:**
1. Click inside the search box  
2. Type `@@@`  

**Expected Result:**
- No suggestions shown  
- “No cities found” or similar message displayed  
- No crash or UI freeze  
- No invalid request sent to backend  

______


## TC_EDGE_005 – Slow Weather API Response

**Precondition:** Network throttling enabled OR API delay simulated  

**Steps:**
1. Search for a valid city  
2. Observe behavior while waiting  

**Expected Result:**
- Loading indicator remains visible  
- UI does not freeze  
  - Timeout message shown (e.g., **“Request timed out. Please try again.”**)  
- No partial or corrupted data displayed 

__________

## TC_EDGE_006 – Weather API Failure

**Precondition:** Weather API is down or blocked  

**Steps:**
1. Perform search for a valid city  

**Expected Result:**
- Friendly error message shown: **“Weather service unavailable”**  
- No application crash  
- User can retry search
_________

## TC_EDGE_007 – Ranking Value Boundaries

**Precondition:** Valid API response received  

**Steps:**
1. Search for any valid city  
2. Inspect returned activity rankings  

**Expected Result:**
- Rank values are always between **1 and 10**  
- No null, negative, decimal, or values greater than 10 and less than 1
- Each activity has a rank for each day  

_________

## TC_EDGE_008 – Extremely Fast Repeated Searches

**Precondition:** Application loaded  

**Steps:**
1. Search **London**  
2. Immediately search **Tokyo**  
3. Immediately search **Paris**  

**Expected Result:**
- Only the **latest** city results are displayed  
- No mixing of old and new data  
- No UI glitches  

______

## TC_EDGE_009 – Duplicate City Names

**Precondition:** System supports cities with the same name in different countries  

**Steps:**
1. Type `Paris`  
2. Observe suggestions  

**Expected Result:**
- Multiple Paris options shown with country/region  
- Selecting one returns correct location data  

______

## TC_EDGE_010 – Very Long Input String

**Steps:**
1. Paste a very long string (200+ characters) into the search box  

**Expected Result:**
- Input handled without crash  
- Either trimmed or rejected with validation message  
- No backend failure  

__________________________________________________________________________________________________


# Activity Ranking API – Manual API Test Cases

## TC_API_001 – Valid City Request

**Precondition:** API is up and weather service available  

**Request:**  
GET `/activity-ranking?city=London`

**Expected Result:**
- Status Code: **200 OK**
- Response contains **7 days** of activity data
- Each day includes:
  - Date
  - Activity Name
  - Rank
  - Reasoning

______

## TC_API_002 – Verify 7-Day Forecast Returned

**Steps:**
1. Send request with a valid city  

**Expected Result:**
- Exactly **7 unique dates** returned
- Dates are consecutive

______


## TC_API_003 – Validate Activity Rank Range

**Steps:**
1. Send request for a valid city  
2. Inspect all rank values  

**Expected Result:**
- Rank is an **integer**
- Rank is **between 1 and 10**
- No null, negative, or decimal ranks
_______

## TC_API_004 – Validate Reasoning Field

**Steps:**
1. Send request for a valid city  

**Expected Result:**
- Each activity entry includes a **non-empty reasoning string**
- Reasoning references weather conditions (e.g., rain, temperature, snowfall)

_____

## TC_API_005 – Invalid City Name

**Request:**  
GET `/activity-ranking?city=FakeCity123`

**Expected Result:**
- Status Code: **400 or 404**
- Error message: **"City not found"** 
- No server crash


## TC_API_006 – Missing City Parameter

**Request:**  
GET `/activity-ranking`

**Expected Result:**
- Status Code: **400 Bad Request**
- Error message: **"City parameter is required"**

____

## TC_API_007 – Empty City Parameter

**Request:**  
GET `/activity-ranking?city=`

**Expected Result:**
- Status Code: **400 Bad Request**
- Validation message returned

____

## TC_API_008 – Special Characters in City Name

**Request:**  
GET `/activity-ranking?city=São Paulo`

**Expected Result:**
- Status Code: **200 OK**
- Data returned successfully
- No encoding issues

____

## TC_API_009 – Numeric City Input

**Request:**  
GET `/activity-ranking?city=12345`

**Expected Result:**
- Status Code: **400**
- Error message explaining invalid city format

____

## TC_API_010 – Extremely Long City Name

**Steps:**
1. Send request with 200+ character city string  

**Expected Result:**
- Status Code: **400**
- Proper validation error
- No backend crash or timeout

_______

## TC_API_011 – Weather Service Failure Handling

**Precondition:** Simulate Open-Meteo API failure  

**Request:**  
GET `/activity-ranking?city=London`

**Expected Result:**
- Status Code: **503 or 500**
- Message: **"Weather service unavailable"**
- Graceful error handling

_____

## TC_API_013 – Response Time Validation

**Steps:**
1. Send request with valid city  

**Expected Result:**
- Response time **< 3 seconds**
- No timeout
____


## TC_API_015 – Date Format Validation

**Steps:**
1. Send valid request  

**Expected Result:**
- Dates are in valid format (e.g., `YYYY-MM-DD`)
- No invalid or null dates

_____


## TC_API_017 – Consistency Between Days

**Steps:**
1. Send request for a valid city  

**Expected Result:**
- Each of the 7 days contains all expected activity entries
- No missing activity for any day

______

## TC_API_018 – Multiple Rapid Requests

**Steps:**
1. Send multiple requests quickly for different cities  

**Expected Result:**
- All responses correspond to the correct city
- No data crossover between responses

_____







