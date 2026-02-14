import axios from "axios";

// Base URL Configuration
const BASE_URL = "http://localhost:3421";

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Feature flag: Set to true when enblock endpoints are available on backend
const ENBLOCK_ENABLED = true;

// ============================================
// AUTHENTICATION APIs
// ============================================

export const authAPI = {
  // Login
  login: async (credentials) => {
    const response = await api.post("/login", credentials);
    return response.data;
  },

  // Register
  register: async (userData) => {
    const response = await api.post("/register", userData);
    return response.data;
  },
};

// ============================================
// PACKAGE MASTER APIs
// ============================================

export const packageAPI = {
  // Get all packages
  getAll: async () => {
    const response = await api.get("/package");
    return response.data;
  },

  // Search packages
  search: async (keyword) => {
    const response = await api.get(`/package/search?keyword=${keyword}`);
    return response.data;
  },

  // Create package
  create: async (packageData) => {
    const response = await api.post("/package", packageData);
    return response.data;
  },

  // Update package
  update: async (id, packageData) => {
    const response = await api.put(`/package/${id}`, packageData);
    return response.data;
  },

  // Delete package
  delete: async (id) => {
    const response = await api.delete(`/package/${id}`);
    return response.data;
  },
};

// ============================================
// COMMODITY MASTER APIs
// ============================================

export const commodityAPI = {
  // Get all commodities
  getAll: async () => {
    const response = await api.get("/commodity");
    return response.data;
  },

  // Search commodities
  search: async (keyword) => {
    const response = await api.get(`/commodity/search?keyword=${keyword}`);
    return response.data;
  },

  // Create commodity
  create: async (commodityData) => {
    const response = await api.post("/commodity", commodityData);
    return response.data;
  },

  // Update commodity
  update: async (id, commodityData) => {
    const response = await api.put(`/commodity/${id}`, commodityData);
    return response.data;
  },

  // Delete commodity
  delete: async (id) => {
    const response = await api.delete(`/commodity/${id}`);
    return response.data;
  },
};

// ============================================
// BANK MASTER APIs
// ============================================

export const bankAPI = {
  // Get all banks
  getAll: async () => {
    const response = await api.get("/bank");
    return response.data;
  },

  // Search banks
  search: async (keyword) => {
    const response = await api.get(`/bank/search?keyword=${keyword}`);
    return response.data;
  },

  // Create bank
  create: async (bankData) => {
    const response = await api.post("/bank", bankData);
    return response.data;
  },

  // Update bank
  update: async (id, bankData) => {
    const response = await api.put(`/bank/${id}`, bankData);
    return response.data;
  },

  // Delete bank
  delete: async (id) => {
    const response = await api.delete(`/bank/${id}`);
    return response.data;
  },
};

// ============================================
// CUSTOMER MASTER APIs
// ============================================

export const customerAPI = {
  // Create customer
  create: async (customerData) => {
    const response = await api.post("/customermasterapi", customerData);
    return response.data;
  },
};

// ============================================
// CONTAINER APIs
// ============================================

export const containerAPI = {
  // Search container
  search: async (query) => {
    const response = await api.get(`/search-container?q=${query}`);
    return response.data;
  },

  // Create container entity
  createEntity: async (entityData) => {
    const response = await api.post("/setentity", entityData);
    return response.data;
  },
};

// ============================================
// GATE IN APIs
// ============================================

export const gateInAPI = {
  // Create gate in entry
  create: async (gateInData) => {
    const response = await api.post("/gate_inapi", gateInData);
    return response.data;
  },
};

// ============================================
// ENBLOCK APIs
// ============================================

export const enblockAPI = {
  // Check existing count
  // Note: Endpoint not available yet, returning default value
  checkExisting: async () => {
    // Return default without making HTTP call to avoid 404 errors
    return { count: 0 };
  },

  // Get uploaded data
  // Note: Endpoint not available yet, returning default value
  getData: async () => {
    // Return default without making HTTP call to avoid 404 errors
    return [];
  },

  // Upload file
  upload: async (file) => {
    if (!ENBLOCK_ENABLED) {
      throw new Error("Enblock upload is not enabled. Please enable ENBLOCK_ENABLED in api.js");
    }
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await api.post("api/enblock/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      // Handle 404 or other errors gracefully
      if (error.response?.status === 404) {
        throw new Error("Upload endpoint not found. Please ensure the backend endpoint /enblock/upload is available.");
      }
      throw error;
    }
  },
};

// Export default api instance for direct use if needed
export default api;

