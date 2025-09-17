export interface ApiResponse {
  success: boolean;
  data?: any;
  error?: string;
  technical_details?: string;
}

export interface ApiRequest {
  message: {
    content: string;
  };
}

const DIRECT_API_URL = 'https://sfaiapigateway.azure-api.net/opportunitypitch/When_an_HTTP_request_is_received/paths/invoke';
const LOCAL_PROXY_URL = '/api/salesforce';
const SUBSCRIPTION_KEY = '4e4607b7c9c9458ebac37c2da7c1dd98';

// Determine which URL to use based on environment
const getApiUrl = () => {
  return window.location.hostname === 'localhost' ? LOCAL_PROXY_URL : DIRECT_API_URL;
};

// API Key management functions (kept for UI compatibility)
export function getStoredApiKey(): string | null {
  return SUBSCRIPTION_KEY;
}

export function setStoredApiKey(apiKey: string): void {
  // No-op since we're using hardcoded key
}

export function isApiKeyConfigured(): boolean {
  return true;
}

function getApiKeyHeader(): string {
  return SUBSCRIPTION_KEY;
}

// Direct API call using proxy to bypass CORS restrictions
async function makeProxyRequest(requestBody: ApiRequest): Promise<any> {
  console.log('Making proxy request via AllOrigins');
  
  const response = await fetch(PROXY_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Ocp-Apim-Subscription-Key': getApiKeyHeader()
    },
    body: JSON.stringify(requestBody)
  });
  
  if (!response.ok) {
    const errorText = await response.text();
    console.log('Proxy error response:', errorText);
    throw new Error(`Proxy request failed: ${response.status} - ${errorText}`);
  }
  
  return await response.json();
}

// XMLHttpRequest approach as fallback for CORS issues
function makeXHRRequest(requestBody: ApiRequest): Promise<any> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    
    xhr.open('POST', DIRECT_API_URL, true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.setRequestHeader('Ocp-Apim-Subscription-Key', getApiKeyHeader());
    
    xhr.onreadystatechange = function() {
      if (xhr.readyState === XMLHttpRequest.DONE) {
        console.log('XHR Response status:', xhr.status);
        console.log('XHR Response headers:', xhr.getAllResponseHeaders());
        
        if (xhr.status === 200) {
          try {
            const response = JSON.parse(xhr.responseText);
            console.log('XHR Response data:', response);
            resolve(response);
          } catch (parseError) {
            console.error('XHR JSON parse error:', parseError);
            reject(new Error('Failed to parse response JSON'));
          }
        } else {
          console.error('XHR Error:', xhr.status, xhr.statusText, xhr.responseText);
          reject(new Error(`API request failed: ${xhr.status} - ${xhr.statusText}`));
        }
      }
    };
    
    xhr.onerror = function(error) {
      console.error('XHR Network error:', error);
      reject(new Error('Network error occurred'));
    };
    
    xhr.ontimeout = function() {
      console.error('XHR Request timeout');
      reject(new Error('Request timeout'));
    };
    
    xhr.timeout = 30000; // 30 second timeout
    
    try {
      xhr.send(JSON.stringify(requestBody));
    } catch (sendError) {
      console.error('XHR Send error:', sendError);
      reject(new Error('Failed to send request'));
    }
  });
}

// Fetch approach as primary method
async function makeFetchRequest(requestBody: ApiRequest): Promise<any> {
  const apiUrl = getApiUrl();
  console.log('Making fetch request to:', apiUrl);
  console.log('Request body:', requestBody);
  console.log('Headers:', {
    'Content-Type': 'application/json',
    'Ocp-Apim-Subscription-Key': getApiKeyHeader()
  });
  
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Ocp-Apim-Subscription-Key': getApiKeyHeader()
      },
      body: JSON.stringify(requestBody)
    });
    
    console.log('Fetch response status:', response.status);
    console.log('Fetch response headers:', [...response.headers.entries()]);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log('Fetch error response:', errorText);
      throw new Error(`API request failed: ${response.status} - ${errorText}`);
    }
    
    const responseData = await response.json();
    console.log('Fetch response data:', responseData);
    return responseData;
    
  } catch (fetchError) {
    console.error('Fetch request failed:', fetchError);
    console.error('Error type:', fetchError.constructor.name);
    console.error('Error message:', fetchError.message);
    throw fetchError;
  }
}

export async function callSalesforceAPI(query: string): Promise<ApiResponse> {
  const requestBody: ApiRequest = {
    message: {
      content: query
    }
  };
  
  console.log('Starting API call with query:', query);
  console.log('Using subscription key:', SUBSCRIPTION_KEY);
  
  try {
    const data = await makeFetchRequest(requestBody);
    
    // Process the response data
    if (data && Array.isArray(data) && data.length > 0) {
      const firstMessage = data[0];
      if (firstMessage.content && firstMessage.content[0] && firstMessage.content[0].text) {
        const contentValue = firstMessage.content[0].text.value;
        
        try {
          const parsedContent = JSON.parse(contentValue);
          return {
            success: true,
            data: parsedContent
          };
        } catch (parseError) {
          console.error('Error parsing response content:', parseError);
          return {
            success: true,
            data: { raw_content: contentValue }
          };
        }
      } else {
        throw new Error('Unexpected response format');
      }
    } else {
      throw new Error('Empty or invalid response');
    }
    
  } catch (error: any) {
    console.error('API call failed:', error);
    
    return {
      success: false,
      error: "API_ERROR",
      technical_details: `API request failed: ${error.message}`
    };
  }
}