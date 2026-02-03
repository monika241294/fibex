// API client for the Plan Catalog backend
// The API URL is configured via environment variable or defaults to localhost:8001

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';

export interface Plan {
  id: string;
  name: string;
  description: string | null;
  speedMbps: number;
  price: string;
  features: string[];
  isActive: boolean;
}

export interface Device {
  id: string;
  name: string;
  type: string;
  description: string | null;
  price: string;
  imageUrl: string | null;
  specs: Record<string, string | number>;
  isAvailable: boolean;
}

export interface ApiError {
  message: string;
  hint?: string;
  errors?: string[];
}

// Fetch all plans from the API
export async function getPlans(): Promise<Plan[]> {
  const response = await fetch(`${API_URL}/api/plans`);
  
  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || `Failed to fetch plans: ${response.status}`);
  }
  
  return response.json();
}

// Fetch all devices from the API (WORKING EXAMPLE)
export async function getDevices(): Promise<Device[]> {
  const response = await fetch(`${API_URL}/api/devices`);
  
  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || `Failed to fetch devices: ${response.status}`);
  }
  
  return response.json();
}

// Check API health
export async function checkHealth(): Promise<{ status: string; database: string }> {
  const response = await fetch(`${API_URL}/api/health`);
  return response.json();
}

// ============================================================================
// Device CRUD - WORKING EXAMPLES
// ============================================================================

export interface CreateDeviceInput {
  name: string;
  type: string;
  description?: string;
  priceCents: number;
  imageUrl?: string;
  specs?: Record<string, string | number>;
}

// Create a new device
export async function createDevice(device: CreateDeviceInput): Promise<Device> {
  const response = await fetch(`${API_URL}/api/devices`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(device)
  });
  
  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || 'Failed to create device');
  }
  
  return response.json();
}

// Update an existing device
export async function updateDevice(id: string, device: CreateDeviceInput): Promise<Device> {
  const response = await fetch(`${API_URL}/api/devices/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(device)
  });
  
  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || 'Failed to update device');
  }
  
  return response.json();
}

// Delete a device
export async function deleteDevice(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/devices/${id}`, {
    method: 'DELETE'
  });
  
  if (!response.ok && response.status !== 204) {
    const error: ApiError = await response.json();
    throw new Error(error.message || 'Failed to delete device');
  }
}

// ============================================================================
// Plan CRUD - YOUR TASK TO IMPLEMENT ON BACKEND
// ============================================================================

export interface CreatePlanInput {
  name: string;
  description?: string;
  speedMbps: number;
  priceCents: number;
  features?: string[];
}

// Create a new plan (requires backend implementation)
export async function createPlan(plan: CreatePlanInput): Promise<Plan> {
  const response = await fetch(`${API_URL}/api/plans`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(plan)
  });
  
  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || 'Failed to create plan');
  }
  
  return response.json();
}

// Update an existing plan (requires backend implementation)
export async function updatePlan(id: string, plan: CreatePlanInput): Promise<Plan> {
  const response = await fetch(`${API_URL}/api/plans/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(plan)
  });
  
  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(error.message || 'Failed to update plan');
  }
  
  return response.json();
}

// Delete a plan (requires backend implementation)
export async function deletePlan(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/plans/${id}`, {
    method: 'DELETE'
  });
  
  if (!response.ok && response.status !== 204) {
    const error: ApiError = await response.json();
    throw new Error(error.message || 'Failed to delete plan');
  }
}
