import axiosInstance from "../config/axiosInstance";

export const onboardingService = {
  async startOnboarding() {
    const response = await axiosInstance.get("/onboarding/start");
    return response.data;
  },

  async completeOnboarding(data) {
    const response = await axiosInstance.post("/onboarding/complete", data);
    return response.data;
  },
};

