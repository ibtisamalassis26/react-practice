const API_BASE_URL = 'http://127.0.0.1:8000';

// Level 1 & 2: GET all buses (with optional search filter)
export async function getBuses(searchTerm = '') {
  const url = searchTerm 
    ? `${API_BASE_URL}/buses?search=${encodeURIComponent(searchTerm)}`
    : `${API_BASE_URL}/buses`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch buses: ${response.statusText}`);
  }
  return await response.json();
}

// Level 2: GET single bus by ID
export async function getBusById(id) {
  const response = await fetch(`${API_BASE_URL}/buses/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch bus #${id}: ${response.statusText}`);
  }
  return await response.json();
}

// Level 2 & 3: POST create new bus
export async function createBus(busData) {
  const response = await fetch(`${API_BASE_URL}/buses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(busData),
  });

  if (!response.ok) {
    throw new Error(`Failed to create bus: ${response.statusText}`);
  }
  return await response.json();
}

// Level 2: PUT update existing bus
export async function updateBus(id, busData) {
  const response = await fetch(`${API_BASE_URL}/buses/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(busData),
  });

  if (!response.ok) {
    throw new Error(`Failed to update bus #${id}: ${response.statusText}`);
  }
  return await response.json();
}

// Level 2: DELETE bus by ID
export async function deleteBus(id) {
  const response = await fetch(`${API_BASE_URL}/buses/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Failed to delete bus #${id}: ${response.statusText}`);
  }
  return await response.json();
}