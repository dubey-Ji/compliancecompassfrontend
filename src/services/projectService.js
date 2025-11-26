import axiosInstance from "../config/axiosInstance";

/**
 * Fetch all projects for the current user's organization
 */
export const fetchProjects = async () => {
  const response = await axiosInstance.get("/projects/");
  return response.data;
};

/**
 * Get the current project from localStorage
 */
export const getCurrentProject = () => {
  const projectStr = localStorage.getItem("currentProject");
  if (projectStr) {
    try {
      return JSON.parse(projectStr);
    } catch (e) {
      return null;
    }
  }
  return null;
};

/**
 * Set the current project in localStorage
 */
export const setCurrentProject = (project) => {
  if (project) {
    localStorage.setItem("currentProject", JSON.stringify(project));
    // Also set the project ID for backward compatibility
    if (project.id) {
      localStorage.setItem("currentProjectId", project.id);
    }
  }
};

/**
 * Get the current project ID from localStorage (for backward compatibility)
 */
export const getCurrentProjectId = () => {
  const project = getCurrentProject();
  return project?.id || localStorage.getItem("currentProjectId");
};

