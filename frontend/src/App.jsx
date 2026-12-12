
import { useState, useEffect } from "react";
import "./App.css";


const API_URL = "https://jobconnect-kobw.onrender.com/api/auth";
const JOBS_API_URL = "https://jobconnect-kobw.onrender.com/api/jobs";
const APPLICATIONS_API_URL = "https://jobconnect-kobw.onrender.com/api/applications";
const SKILL_PROFILE_API_URL = "https://jobconnect-kobw.onrender.com/api/skill-profile";
const CHALLENGES_API_URL = "https://jobconnect-kobw.onrender.com/api/challenges";
const CANDIDATE_PROFILE_API_URL = "https://jobconnect-kobw.onrender.com/api/candidate-profile";


const initialJobs = [
  {
    role: "Frontend Developer",
    company: "Tech Solutions",
    location: "Hyderabad",
    type: "Full Time",
    salary: "₹3-5 LPA",
    category: "Development",
    requiredSkills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    role: "MERN Stack Developer",
    company: "Digital Works",
    location: "Bangalore",
    type: "Internship",
    salary: "₹15,000/month",
    category: "Development",
    requiredSkills: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    role: "UI/UX Designer",
    company: "Creative Studio",
    location: "Hyderabad",
    type: "Full Time",
    salary: "₹4-6 LPA",
    category: "Design",
    requiredSkills: ["Figma", "UI Design", "UX Research"],
  },
  {
    role: "Data Analyst",
    company: "Data Tech",
    location: "Pune",
    type: "Full Time",
    salary: "₹3-4 LPA",
    category: "Data Science",
    requiredSkills: ["Python", "SQL", "Excel"],
  },
];

const emptyJobForm = {
  role: "",
  company: "",
  location: "",
  type: "Full Time",
  salary: "",
  category: "Development",
  requiredSkills: "",
};

const emptySkillProfile = {
  skills: "",
  experienceLevel: "Fresher",
  yearsOfExperience: "0",
  preferredRoles: "",
  careerGoals: "",
};

const emptyChallengeForm = {
  title: "",
  jobRole: "",
  category: "Development",
  difficulty: "Beginner",
  description: "",
  instructions: "",
  expectedOutput: "",
  evaluationCriteria: "",
  points: 100,
};

const emptyCandidateProfile = {
  fullName: "",
  phone: "",
  location: "",
  education: "",
  college: "",
  graduationYear: "",
  skills: "",
  experience: "Fresher",
  resume: "",
  about: "",
};

const styles = {
  modal: {
    width: "94%",
    maxWidth: "760px",
    maxHeight: "90vh",
    overflowY: "auto",
    padding: "28px",
    borderRadius: "16px",
    background: "#ffffff",
  },
  section: {
    marginTop: "22px",
    padding: "22px",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    background: "#ffffff",
  },
  muted: {
    color: "#64748b",
    lineHeight: 1.6,
  },
  progressTrack: {
    height: "10px",
    width: "100%",
    background: "#e2e8f0",
    borderRadius: "20px",
    overflow: "hidden",
  },
  skillPill: {
    display: "inline-flex",
    padding: "7px 13px",
    borderRadius: "20px",
    fontSize: "13px",
    margin: "4px",
  },
  roadmapCard: {
    padding: "18px",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    background: "#f8fafc",
    marginTop: "14px",
  },
};

function App() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("All");

  const [currentUser, setCurrentUser] = useState(null);
  console.log("Logged-in user:", currentUser);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [authError, setAuthError] = useState(false);
  const [loading, setLoading] = useState(false);

  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationLoading, setApplicationLoading] = useState(false);
  const [myApplications, setMyApplications] = useState([]);
  const [showMyApplications, setShowMyApplications] = useState(false);

  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [allApplications, setAllApplications] = useState([]);
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);
  const [jobForm, setJobForm] = useState({ ...emptyJobForm });

  const [showCareerFit, setShowCareerFit] = useState(false);
  const [skillProfileLoading, setSkillProfileLoading] = useState(false);
  const [skillProfileMessage, setSkillProfileMessage] = useState("");
  const [skillGapLoading, setSkillGapLoading] = useState(false);
  const [skillProfile, setSkillProfile] = useState({
    ...emptySkillProfile,
  });

  const [learningRoadmap, setLearningRoadmap] = useState([]);
  const [roadmapLoading, setRoadmapLoading] = useState(false);
  const [roadmapMessage, setRoadmapMessage] = useState("");

  const [candidateProfile, setCandidateProfile] = useState(
    emptyCandidateProfile
  );
  const [resumeFile, setResumeFile] = useState(null);
  const [showCandidateProfile, setShowCandidateProfile] = useState(false);
  const [candidateProfileLoading, setCandidateProfileLoading] = useState(false);
  const [candidateProfileMessage, setCandidateProfileMessage] = useState("");

  // Candidate Challenge Arena
  const [showChallengeArena, setShowChallengeArena] = useState(false);
  const [challenges, setChallenges] = useState([]);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [challengeSubmissions, setChallengeSubmissions] = useState([]);
  const [challengeLoading, setChallengeLoading] = useState(false);
  const [challengeMessage, setChallengeMessage] = useState("");

  // Admin Challenge Management
  const [showManageChallenges, setShowManageChallenges] = useState(false);
  const [challengeForm, setChallengeForm] = useState({
    ...emptyChallengeForm,
  });
  const [challengeAdminLoading, setChallengeAdminLoading] = useState(false);
  const [challengeAdminMessage, setChallengeAdminMessage] = useState("");

  // Admin Challenge Evaluation
  const [adminSubmissions, setAdminSubmissions] = useState([]);
  const [evaluationLoading, setEvaluationLoading] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [evaluationScore, setEvaluationScore] = useState("");
  const [evaluationFeedback, setEvaluationFeedback] = useState("");
  const [evaluationMessage, setEvaluationMessage] = useState("");

  // Load jobs
  useEffect(() => {
    const loadJobs = async () => {
      try {
        const response = await fetch(JOBS_API_URL);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load jobs.");
        }

        if (Array.isArray(data) && data.length === 0) {
          const savedJobs = await Promise.all(
            initialJobs.map(async (job) => {
              const result = await fetch(JOBS_API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(job),
              });

              const savedJob = await result.json();

              if (!result.ok) {
                throw new Error(
                  savedJob.message || "Could not add sample jobs."
                );
              }

              return savedJob;
            })
          );

          setJobs(savedJobs);
        } else {
          setJobs(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("Jobs loading error:", error);
        alert(error.message);
      }
    };

    loadJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const role = (job.role || "").toLowerCase();
    const company = (job.company || "").toLowerCase();
    const jobLocation = (job.location || "").toLowerCase();

    return (
      (role.includes(search.toLowerCase()) ||
        company.includes(search.toLowerCase())) &&
      jobLocation.includes(location.toLowerCase()) &&
      (category === "All" || job.category === category)
    );
  });

  const formatSkillProfile = (data) => ({
    skills: (data.skills || []).join(", "),
    experienceLevel: data.experienceLevel || "Fresher",
    yearsOfExperience: String(data.yearsOfExperience ?? 0),
    preferredRoles: (data.preferredRoles || []).join(", "),
    careerGoals: data.careerGoals || "",
  });

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthMessage("");
    setAuthError(false);
    setShowAuth(true);
  };

  // Login and Signup
  
// Login and Signup
const handleAuth = async (e) => {
  e.preventDefault();
  setLoading(true);
  setAuthMessage("");
  setAuthError(false);

  const endpoint = authMode === "signup" ? "/register" : "/login";

  const body =
    authMode === "signup"
      ? { fullName, email, password }
      : { email, password };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    if (authMode === "signup") {
      setAuthMessage("Registration successful! Please log in.");
      setAuthMode("login");
      setPassword("");
    } else {
      if (!data.token) {
        throw new Error("Login token not received. Please try again.");
      }

      // Save JWT token
      localStorage.setItem("token", data.token);

      setCurrentUser(data.user);
      setShowAuth(false);
      setFullName("");
      setEmail("");
      setPassword("");
      setAuthMessage("");
    }
  } catch (error) {
    setAuthMessage(error.message);
    setAuthError(true);
  } finally {
    setLoading(false);
  }
};


  // View job and load profile
  const handleViewJob = async (job) => {
    setSelectedJob(job);
    setShowApplicationForm(false);
    setRoadmapMessage("");
    setLearningRoadmap([]);

    if (!currentUser) return;

    setSkillGapLoading(true);

    try {
      const userId = currentUser.id || currentUser._id;
      const response = await fetch(`${SKILL_PROFILE_API_URL}/${userId}`, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to load your skill profile.");
      }

      if (data) {
        setSkillProfile(formatSkillProfile(data));
        setLearningRoadmap(data.learningRoadmap || []);
      }
    } catch (error) {
      console.error("Skill profile loading error:", error);
    } finally {
      setSkillGapLoading(false);
    }
  };

  // Skill gap analysis
  const getSkillAnalysis = (job) => {
    const requiredSkills = Array.isArray(job?.requiredSkills)
      ? job.requiredSkills
      : [];

    const candidateSkills = skillProfile.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    const normalize = (skill) =>
      skill.trim().toLowerCase().replace(/\s+/g, " ");

    const candidateSet = new Set(candidateSkills.map(normalize));
    const matchedSkills = requiredSkills.filter((skill) =>
      candidateSet.has(normalize(skill))
    );
    const missingSkills = requiredSkills.filter(
      (skill) => !candidateSet.has(normalize(skill))
    );

    const percentage =
      requiredSkills.length > 0
        ? Math.round((matchedSkills.length / requiredSkills.length) * 100)
        : 0;

    return { requiredSkills, matchedSkills, missingSkills, percentage };
  };

  // Learning suggestions
  const getLearningContent = (skill) => {
    const suggestions = {
      react: {
        topics: [
          "Introduction to React",
          "Components, Props and State",
          "React Hooks: useState and useEffect",
          "React Routing",
        ],
        project: "Build a React Todo Application",
      },
      javascript: {
        topics: [
          "JavaScript Variables and Data Types",
          "Functions and Arrays",
          "Objects and ES6 Concepts",
          "Promises and Async/Await",
        ],
        project: "Build an Interactive Calculator",
      },
      html: {
        topics: [
          "HTML Document Structure",
          "Forms and Input Elements",
          "Semantic HTML",
          "HTML Tables and Media",
        ],
        project: "Build a Personal Portfolio Website",
      },
      css: {
        topics: [
          "CSS Selectors and Properties",
          "Flexbox and Grid",
          "Responsive Web Design",
          "CSS Animations",
        ],
        project: "Build a Responsive Landing Page",
      },
      "node.js": {
        topics: [
          "Node.js Fundamentals",
          "Modules and NPM",
          "File System and Events",
          "Building REST APIs",
        ],
        project: "Build a Node.js REST API",
      },
      express: {
        topics: [
          "Express.js Introduction",
          "Routing and Middleware",
          "Handling Requests and Responses",
          "REST API Development",
        ],
        project: "Build a Job Management API",
      },
      mongodb: {
        topics: [
          "MongoDB Fundamentals",
          "Collections and Documents",
          "CRUD Operations",
          "Mongoose and Schemas",
        ],
        project: "Build a Student Database",
      },
      python: {
        topics: [
          "Python Basics",
          "Conditions and Loops",
          "Functions and Data Structures",
          "File Handling",
        ],
        project: "Build a Student Management System",
      },
      sql: {
        topics: [
          "SQL Fundamentals",
          "SELECT and WHERE Queries",
          "Joins and Relationships",
          "Aggregate Functions",
        ],
        project: "Build a Database for a Job Portal",
      },
      figma: {
        topics: [
          "Figma Interface Basics",
          "Frames and Components",
          "Prototyping",
          "Auto Layout",
        ],
        project: "Design a Job Portal App",
      },
    };

    const key = skill.toLowerCase().trim();

    return (
      suggestions[key] || {
        topics: [
          `${skill} Fundamentals`,
          `${skill} Important Concepts`,
          `${skill} Practical Exercises`,
          `${skill} Advanced Practice`,
        ],
        project: `Build a practical project using ${skill}`,
      }
    );
  };

  // Generate roadmap
  const handleGenerateRoadmap = async (job) => {
    if (!currentUser) {
      openAuth("login");
      return;
    }

    setRoadmapLoading(true);
    setRoadmapMessage("");

    try {
      const analysis = getSkillAnalysis(job);

      if (analysis.missingSkills.length === 0) {
        setLearningRoadmap([]);
        setRoadmapMessage(
          "Excellent! You already have all the required skills for this job."
        );
        return;
      }

      const newRoadmap = analysis.missingSkills.map((skill) => {
        const content = getLearningContent(skill);

        return {
          jobRole: job.role,
          skill,
          topics: content.topics,
          project: content.project,
          completed: false,
        };
      });

      const userId = currentUser.id || currentUser._id;

const response = await fetch(
  `${SKILL_PROFILE_API_URL}/roadmap/${userId}`,
  {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify({ learningRoadmap: newRoadmap }),
  }
);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to generate your roadmap.");
      }

      setLearningRoadmap(data.learningRoadmap || []);
      setRoadmapMessage("Your personalized learning roadmap is ready!");
    } catch (error) {
      setRoadmapMessage(error.message);
    } finally {
      setRoadmapLoading(false);
    }
  };

  // Update roadmap progress

const handleRoadmapProgress = async (roadmapId, completed) => {
  try {
    const userId = currentUser.id || currentUser._id;

    const response = await fetch(
      `${SKILL_PROFILE_API_URL}/roadmap/${userId}/${roadmapId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ completed }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to update learning progress.");
    }

    setLearningRoadmap(data.learningRoadmap || []);

  } catch (error) {
    alert(error.message);
  }
};
  // Apply for job
  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser || !selectedJob) return;

    setApplicationLoading(true);

    const form = e.currentTarget;
    const resumeFile = form.elements.resume.files[0];

    if (!resumeFile) {
      alert("Please upload your resume.");
      setApplicationLoading(false);
      return;
    }

    const applicationData = {
      fullName: currentUser.fullName,
      email: currentUser.email,
      phone: form.elements.phone.value,
      resume: resumeFile.name,
      jobRole: selectedJob.role,
      company: selectedJob.company,
    };

    try {
      const response = await fetch(`${APPLICATIONS_API_URL}/apply`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
  body: JSON.stringify(applicationData),
});

const data = await response.json();

if (!response.ok) {
  throw new Error(data.message || "Application failed.");
}
      alert(data.message || "Application submitted successfully!");
      setShowApplicationForm(false);
      setSelectedJob(null);
    } catch (error) {
      alert(error.message);
    } finally {
      setApplicationLoading(false);
    }
  };

  // Candidate applications
  const handleMyApplications = async () => {
    if (!currentUser) return;

    try {
      const response = await fetch(
  `${APPLICATIONS_API_URL}/my-applications?email=${encodeURIComponent(
    currentUser.email
  )}`,
  {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  }
);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch applications.");
      }

      setMyApplications(Array.isArray(data) ? data : []);
      setShowMyApplications(true);
    } catch (error) {
      alert(error.message);
    }
  };

  // Admin applications
  const handleAllApplications = async () => {
    try {
      const response = await fetch(`${APPLICATIONS_API_URL}/all`, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch applications.");
      }

      setAllApplications(Array.isArray(data) ? data : []);
    } catch (error) {
      alert(error.message);
    }
  };

  // Update application status
  const handleStatusChange = async (applicationId, status) => {
    try {
      const response = await fetch(
        `${APPLICATIONS_API_URL}/status/${applicationId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update status.");
      }

      const updatedApplication = data.application || data;

      setAllApplications((previous) =>
        previous.map((application) =>
          application._id === applicationId
            ? { ...application, ...updatedApplication }
            : application
        )
      );

      alert("Application status updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Open CareerFit
  const handleOpenCareerFit = async () => {
    if (!currentUser) {
      openAuth("login");
      return;
    }

    setShowCareerFit(true);
    setSkillProfileMessage("");
    setSkillProfileLoading(true);

    try {
      const userId = currentUser.id || currentUser._id;
      const response = await fetch(`${SKILL_PROFILE_API_URL}/${userId}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load your skill profile.");
      }

      if (data) {
        setSkillProfile(formatSkillProfile(data));
      } else {
        setSkillProfile({ ...emptySkillProfile });
      }
    } catch (error) {
      setSkillProfileMessage(error.message);
    } finally {
      setSkillProfileLoading(false);
    }
  };

  // Save CareerFit profile
  const handleSaveSkillProfile = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      setSkillProfileMessage("Please log in to save your profile.");
      return;
    }

    setSkillProfileLoading(true);
    setSkillProfileMessage("");

    try {
      const userId = currentUser.id || currentUser._id;

      const profileData = {
        userId,
        skills: skillProfile.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        experienceLevel: skillProfile.experienceLevel,
        yearsOfExperience: Number(skillProfile.yearsOfExperience) || 0,
        preferredRoles: skillProfile.preferredRoles
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        careerGoals: skillProfile.careerGoals,
      };

      const response = await fetch(SKILL_PROFILE_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save your skill profile.");
      }

      setSkillProfileMessage("Your CareerFit profile was saved successfully!");
    } catch (error) {
      setSkillProfileMessage(error.message);
    } finally {
      setSkillProfileLoading(false);
    }
  };

  // Open candidate challenge arena
  const handleOpenChallenges = async () => {
    if (!currentUser) {
      openAuth("login");
      return;
    }

    setShowChallengeArena(true);
    setSelectedChallenge(null);
    setChallengeAnswer("");
    setChallengeMessage("");
    setChallengeLoading(true);

    try {
      const userId = currentUser.id || currentUser._id;

      const [challengeResponse, submissionResponse] = await Promise.all([
        fetch(CHALLENGES_API_URL),
        fetch(`${CHALLENGES_API_URL}/submissions/${userId}`),
      ]);

      const challengeData = await challengeResponse.json();
      const submissionData = await submissionResponse.json();

      if (!challengeResponse.ok) {
        throw new Error(challengeData.message || "Unable to load challenges.");
      }

      if (!submissionResponse.ok) {
        throw new Error(
          submissionData.message || "Unable to load submission history."
        );
      }

      setChallenges(Array.isArray(challengeData) ? challengeData : []);
      setChallengeSubmissions(
        Array.isArray(submissionData) ? submissionData : []
      );
    } catch (error) {
      setChallengeMessage(error.message);
    } finally {
      setChallengeLoading(false);
    }
  };

  // Submit challenge
  const handleChallengeSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser || !selectedChallenge) return;

    if (!challengeAnswer.trim()) {
      setChallengeMessage("Please enter your answer before submitting.");
      return;
    }

    setChallengeLoading(true);
    setChallengeMessage("");

    try {
      const userId = currentUser.id || currentUser._id;

      const response = await fetch(`${CHALLENGES_API_URL}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          challengeId: selectedChallenge._id,
          answer: challengeAnswer,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit your challenge.");
      }

      setChallengeMessage(
        "Challenge submitted successfully! Your submission is awaiting evaluation."
      );
      setChallengeAnswer("");

      const historyResponse = await fetch(
        `${CHALLENGES_API_URL}/submissions/${userId}`
      );

      const historyData = await historyResponse.json();

      if (historyResponse.ok) {
        setChallengeSubmissions(
          Array.isArray(historyData) ? historyData : []
        );
      }
    } catch (error) {
      setChallengeMessage(error.message);
    } finally {
      setChallengeLoading(false);
    }
  };

  // Admin: Open challenge management
  const handleOpenManageChallenges = async () => {
    if (currentUser?.role !== "admin") return;

    setShowManageChallenges(true);
    setChallengeAdminMessage("");
    setChallengeAdminLoading(true);

    try {
      const response = await fetch(CHALLENGES_API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load challenges.");
      }

      setChallenges(Array.isArray(data) ? data : []);
    } catch (error) {
      setChallengeAdminMessage(error.message);
    } finally {
      setChallengeAdminLoading(false);
    }
  };

  // Admin: Publish challenge
  const handleSaveChallenge = async (e) => {
    e.preventDefault();
    if (currentUser?.role !== "admin") return;

    setChallengeAdminLoading(true);
    setChallengeAdminMessage("");

    try {
      const challengeData = {
        title: challengeForm.title.trim(),
        jobRole: challengeForm.jobRole.trim(),
        category: challengeForm.category,
        difficulty: challengeForm.difficulty,
        description: challengeForm.description.trim(),
        instructions: challengeForm.instructions
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        expectedOutput: challengeForm.expectedOutput.trim(),
        evaluationCriteria: challengeForm.evaluationCriteria
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        points: Number(challengeForm.points),
      };

      const response = await fetch(CHALLENGES_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(challengeData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to publish challenge.");
      }

      setChallenges((previous) => [data, ...previous]);
      setChallengeForm({ ...emptyChallengeForm });
      setChallengeAdminMessage("Challenge published successfully!");
    } catch (error) {
      setChallengeAdminMessage(error.message);
    } finally {
      setChallengeAdminLoading(false);
    }
  };

  // Admin: Load submissions
  const handleLoadAdminSubmissions = async () => {
    setEvaluationLoading(true);
    setEvaluationMessage("");

    try {
      const response = await fetch(
        `${CHALLENGES_API_URL}/admin/submissions`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load submissions.");
      }

      setAdminSubmissions(Array.isArray(data) ? data : []);
    } catch (error) {
      setEvaluationMessage(error.message);
    } finally {
      setEvaluationLoading(false);
    }
  };

  // Admin: Evaluate submission
  const handleEvaluateSubmission = async (e) => {
    e.preventDefault();
    if (!selectedSubmission) return;

    if (
      evaluationScore === "" ||
      Number(evaluationScore) < 0 ||
      Number(evaluationScore) > 100
    ) {
      setEvaluationMessage("Please enter a score between 0 and 100.");
      return;
    }

    if (!evaluationFeedback.trim()) {
      setEvaluationMessage("Please enter feedback for the candidate.");
      return;
    }

    setEvaluationLoading(true);
    setEvaluationMessage("");

    try {
      const response = await fetch(
        `${CHALLENGES_API_URL}/admin/submissions/${selectedSubmission._id}/evaluate`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            score: Number(evaluationScore),
            feedback: evaluationFeedback.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Evaluation failed.");
      }

      const updatedSubmission = data.submission || data;

      setAdminSubmissions((previous) =>
        previous.map((item) =>
          item._id === updatedSubmission._id ? updatedSubmission : item
        )
      );

      setSelectedSubmission(null);
      setEvaluationScore("");
      setEvaluationFeedback("");
      setEvaluationMessage("Submission evaluated successfully!");
    } catch (error) {
      setEvaluationMessage(error.message);
    } finally {
      setEvaluationLoading(false);
    }
  };

  
  // Open Candidate Profile
  const handleOpenCandidateProfile = async () => {
    if (!currentUser) {
      openAuth("login");
      return;
    }

    setShowCandidateProfile(true);
    setCandidateProfileLoading(true);
    setCandidateProfileMessage("");

    try {
      const userId = currentUser._id || currentUser.id;

      if (!userId) {
        throw new Error("User ID not found. Please log in again.");
      }

      const response = await fetch(
        `${CANDIDATE_PROFILE_API_URL}/${userId}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load profile.");
      }

      setCandidateProfile({
        ...emptyCandidateProfile,
        ...data,
        fullName: data.fullName || currentUser.fullName || "",
        skills: Array.isArray(data.skills)
          ? data.skills.join(", ")
          : data.skills || "",
      });
    } catch (error) {
      setCandidateProfileMessage(error.message);
    } finally {
      setCandidateProfileLoading(false);
    }
  };

  // Save Candidate Profile
  const handleSaveCandidateProfile = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      setCandidateProfileMessage("Please log in first.");
      return;
    }

    setCandidateProfileLoading(true);
    setCandidateProfileMessage("");

    try {
      const userId = currentUser._id || currentUser.id;

      if (!userId) {
        throw new Error("User ID not found. Please log in again.");
      }

      const profileData = {
        ...candidateProfile,
        skills: candidateProfile.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      const response = await fetch(
        `${CANDIDATE_PROFILE_API_URL}/${userId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(profileData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save profile.");
      }

      const savedProfile = data.profile || data;

      setCandidateProfile({
        ...emptyCandidateProfile,
        ...savedProfile,
        fullName:
          savedProfile.fullName || currentUser.fullName || "",
        skills: Array.isArray(savedProfile.skills)
          ? savedProfile.skills.join(", ")
          : "",
      });

      setCandidateProfileMessage(
        data.message || "Profile saved successfully!"
      );
    } catch (error) {
      setCandidateProfileMessage(error.message);
    } finally {
      setCandidateProfileLoading(false);
    }
  };

  // Upload Candidate Resume
  const handleUploadResume = async () => {
    if (!currentUser || !resumeFile) {
      setCandidateProfileMessage("Please select a PDF resume first.");
      return;
    }

    if (resumeFile.type !== "application/pdf") {
      setCandidateProfileMessage("Only PDF files are allowed.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resumeFile);

    setCandidateProfileLoading(true);
    setCandidateProfileMessage("");

    try {
      const userId = currentUser._id || currentUser.id;

      if (!userId) {
        throw new Error("User ID not found. Please log in again.");
      }

      const response = await fetch(
        `${CANDIDATE_PROFILE_API_URL}/${userId}/resume`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Resume upload failed.");
      }

      setCandidateProfile((previous) => ({
        ...previous,
        resume: data.resume || data.profile?.resume || "",
      }));

      setResumeFile(null);

      setCandidateProfileMessage(
        data.message || "Resume uploaded successfully!"
      );
    } catch (error) {
      setCandidateProfileMessage(error.message);
    } finally {
      setCandidateProfileLoading(false);
    }
  };


  // Logout
  const handleLogout = () => {
    setCurrentUser(null);
    setMyApplications([]);
    setAllApplications([]);
    setShowMyApplications(false);
    setShowAdminDashboard(false);
    setShowJobForm(false);
    setShowApplicationForm(false);
    setShowCareerFit(false);
    setShowChallengeArena(false);
    setShowManageChallenges(false);
    setShowCandidateProfile(false);
    setCandidateProfile(emptyCandidateProfile);
    setCandidateProfileMessage("");
    setSelectedJob(null);
    setSelectedChallenge(null);
    setSelectedSubmission(null);
    setLearningRoadmap([]);
    setSkillProfile({ ...emptySkillProfile });
    alert("Logged out successfully!");
  };

  // Add job form
  const openAddJobForm = () => {
    setEditingJobId(null);
    setJobForm({ ...emptyJobForm });
    setShowAdminDashboard(false);
    setShowJobForm(true);
  };

  // Edit job form
  const openEditJobForm = (job) => {
    setEditingJobId(job._id);

    setJobForm({
      role: job.role || "",
      company: job.company || "",
      location: job.location || "",
      type: job.type || "Full Time",
      salary: job.salary || "",
      category: job.category || "Development",
      requiredSkills: Array.isArray(job.requiredSkills)
        ? job.requiredSkills.join(", ")
        : "",
    });

    setShowAdminDashboard(false);
    setShowJobForm(true);
  };

  // Save job
  const handleSaveJob = async (e) => {
    e.preventDefault();

    try {
      const isEditing = editingJobId !== null;

      const jobData = {
        ...jobForm,
        requiredSkills: jobForm.requiredSkills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      const response = await fetch(
        isEditing ? `${JOBS_API_URL}/${editingJobId}` : JOBS_API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(jobData),
        }
      );

      const savedJob = await response.json();

      if (!response.ok) {
        throw new Error(savedJob.message || "Failed to save job.");
      }

      if (isEditing) {
        setJobs((previous) =>
          previous.map((job) =>
            job._id === editingJobId ? savedJob : job
          )
        );
      } else {
        setJobs((previous) => [...previous, savedJob]);
      }

      alert(
        isEditing ? "Job updated successfully!" : "Job added successfully!"
      );
      setShowJobForm(false);
      setEditingJobId(null);
      setJobForm({ ...emptyJobForm });
      setShowAdminDashboard(true);
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete job
  const handleDeleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      const response = await fetch(`${JOBS_API_URL}/${jobId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete job.");
      }

      setJobs((previous) => previous.filter((job) => job._id !== jobId));
      alert("Job deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  const completedRoadmap = learningRoadmap.filter(
    (item) => item.completed
  ).length;

  const roadmapPercentage =
    learningRoadmap.length > 0
      ? Math.round((completedRoadmap / learningRoadmap.length) * 100)
      : 0;

  // IMPORTANT: All JSX starts inside this return.
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          JobConnect<span>.</span>
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#jobs">Find Jobs</a>
          <a href="#categories">Categories</a>

          {currentUser && (
            <button
              className="login-btn"
              onClick={handleOpenCandidateProfile}
            >
              My Profile
            </button>
          )}
        </div>

        <div className="nav-buttons">
          {currentUser ? (
            <>
              <span>Hi, {currentUser.fullName}</span>

              {currentUser.role === "admin" && (
                <button
                  className="login-btn"
                  onClick={() => setShowAdminDashboard(true)}
                >
                  Admin Dashboard
                </button>
              )}

              <button className="login-btn" onClick={handleOpenChallenges}>
                Challenge Arena
              </button>

              <button className="login-btn" onClick={handleOpenCareerFit}>
                CareerFit Lab
              </button>

              <button className="login-btn" onClick={handleMyApplications}>
                My Applications
              </button>

              <button className="login-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="login-btn" onClick={() => openAuth("login")}>
                Login
              </button>

              <button className="signup-btn" onClick={() => openAuth("signup")}>
                Sign Up
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Admin Dashboard */}
      {showAdminDashboard && currentUser?.role === "admin" && (
        <div className="modal-overlay">
          <div className="admin-modal">
            <button
              className="close-btn"
              onClick={() => setShowAdminDashboard(false)}
            >
              ×
            </button>

            <div className="admin-header">
              <div>
                <h2>Admin Dashboard</h2>
                <p>
                  Welcome, {currentUser.fullName}! Manage jobs and candidate
                  submissions here.
                </p>
              </div>
              <span className="admin-count">{jobs.length} Jobs</span>
            </div>

            {/* Challenge Management */}
            <div className="admin-applications" style={{ marginBottom: "25px" }}>
              <h3>🚀 Practical Challenge Management</h3>
              <p style={{ margin: "8px 0 15px", color: "#64748b" }}>
                Create real-world challenges to evaluate candidates' practical
                skills.
              </p>

              <button
                className="admin-add-btn"
                onClick={handleOpenManageChallenges}
              >
                + Manage Challenges
              </button>
            </div>

            {/* Job Vacancies */}
            <div className="admin-section-heading">
              <div>
                <h3>Manage Job Vacancies</h3>
                <p>View, edit or add job opportunities.</p>
              </div>

              <button className="admin-add-btn" onClick={openAddJobForm}>
                + Add New Job
              </button>
            </div>

            {jobs.length === 0 ? (
              <p className="admin-empty">No job vacancies available.</p>
            ) : (
              <div className="admin-job-grid">
                {jobs.map((job) => (
                  <div className="admin-job-card" key={job._id}>
                    <h3>{job.role}</h3>
                    <p className="admin-company">{job.company}</p>

                    <div className="admin-job-info">
                      <span>📍 {job.location}</span>
                      <span>🕒 {job.type}</span>
                      <span>💰 {job.salary}</span>
                    </div>

                    <span className="admin-category">{job.category}</span>

                    <p>
                      <strong>Required Skills:</strong>{" "}
                      {(job.requiredSkills || []).join(", ") || "Not added"}
                    </p>

                    <div className="admin-card-actions">
                      <button
                        className="admin-edit-btn"
                        onClick={() => openEditJobForm(job)}
                      >
                        Edit
                      </button>

                      <button
                        className="admin-delete-btn"
                        onClick={() => handleDeleteJob(job._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Candidate Challenge Evaluations */}
            <div className="admin-applications" style={{ marginTop: "25px" }}>
              <h3>Candidate Challenge Evaluations</h3>
              <p>Review candidate submissions and provide scores and feedback.</p>

              <button
                className="admin-add-btn"
                onClick={handleLoadAdminSubmissions}
                disabled={evaluationLoading}
                style={{ marginTop: "12px" }}
              >
                {evaluationLoading ? "Loading..." : "View Candidate Submissions"}
              </button>

              {evaluationMessage && (
                <p style={{ marginTop: "12px" }}>{evaluationMessage}</p>
              )}

              {evaluationLoading && (
                <p style={{ marginTop: "15px" }}>Loading submissions...</p>
              )}

              <div className="admin-job-grid" style={{ marginTop: "20px" }}>
                {adminSubmissions.map((submission) => (
                  <div className="admin-job-card" key={submission._id}>
                    <h3>{submission.challengeId?.title || "Challenge"}</h3>

                    <p>
                      <strong>Candidate:</strong>{" "}
                      {submission.userId?.fullName ||
                        submission.userId?.name ||
                        "Candidate"}
                    </p>

                    <p>
                      <strong>Submitted:</strong>{" "}
                      {submission.createdAt
                        ? new Date(submission.createdAt).toLocaleDateString()
                        : "N/A"}
                    </p>

                    <p>
                      <strong>Status:</strong> {submission.status}
                    </p>

                    <p>
                      <strong>Score:</strong> {submission.score}/100
                    </p>

                    <button
                      className="admin-edit-btn"
                      onClick={() => {
                        setSelectedSubmission(submission);
                        setEvaluationScore(
                          submission.status === "Evaluated"
                            ? String(submission.score ?? 0)
                            : ""
                        );
                        setEvaluationFeedback(
                          submission.status === "Evaluated"
                            ? submission.feedback || ""
                            : ""
                        );
                        setEvaluationMessage("");
                      }}
                    >
                      Review & Evaluate
                    </button>
                  </div>
                ))}
              </div>

              {!evaluationLoading && adminSubmissions.length === 0 && (
                <p className="admin-empty" style={{ marginTop: "15px" }}>
                  No submissions loaded. Click View Candidate Submissions.
                </p>
              )}
            </div>

            {/* Applications */}
            <div className="admin-applications" style={{ marginTop: "25px" }}>
              <h3>Applications</h3>
              <p>View all job applications submitted by users.</p>

              <button
                className="admin-add-btn"
                onClick={handleAllApplications}
                style={{ marginTop: "12px" }}
              >
                View All Applications
              </button>

              {allApplications.length === 0 ? (
                <p className="admin-empty">
                  No applications found. Click above to load applications.
                </p>
              ) : (
                <div className="admin-job-grid">
                  {allApplications.map((application) => (
                    <div className="admin-job-card" key={application._id}>
                      <h3>{application.fullName}</h3>

                      <div className="admin-job-info">
                        <span>📧 {application.email}</span>
                        <span>📞 {application.phone}</span>
                        <span>💼 {application.jobRole}</span>
                        <span>🏢 {application.company}</span>
                        <span>📄 Resume: {application.resume}</span>

                        <span>
                          Status:{" "}
                          <select
                            className={`status-select status-${(
                              application.status || "Pending"
                            ).toLowerCase()}`}
                            value={application.status || "Pending"}
                            onChange={(e) =>
                              handleStatusChange(
                                application._id,
                                e.target.value
                              )
                            }
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Evaluate Submission Modal */}
      {selectedSubmission && currentUser?.role === "admin" && (
        <div className="modal-overlay">
          <div className="modal" style={styles.modal}>
            <button
              className="close-btn"
              onClick={() => {
                setSelectedSubmission(null);
                setEvaluationMessage("");
              }}
            >
              ×
            </button>

            <h2>Evaluate Candidate Submission</h2>
            <p style={{ ...styles.muted, marginTop: "8px" }}>
              Challenge: {selectedSubmission.challengeId?.title || "Challenge"}
            </p>

            <div style={styles.section}>
              <h3>Candidate Answer</h3>
              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  marginTop: "12px",
                  fontFamily: "inherit",
                }}
              >
                {selectedSubmission.answer}
              </pre>
            </div>

            <form onSubmit={handleEvaluateSubmission}>
              <div className="admin-field" style={{ marginTop: "18px" }}>
                <label>Score (0–100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={evaluationScore}
                  onChange={(e) => setEvaluationScore(e.target.value)}
                  required
                />
              </div>

              <div className="admin-field" style={{ marginTop: "18px" }}>
                <label>Feedback</label>
                <textarea
                  rows="5"
                  value={evaluationFeedback}
                  onChange={(e) => setEvaluationFeedback(e.target.value)}
                  placeholder="Write feedback for the candidate..."
                  required
                />
              </div>

              {evaluationMessage && (
                <p style={{ marginTop: "12px" }}>{evaluationMessage}</p>
              )}

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="admin-cancel-btn"
                  onClick={() => setSelectedSubmission(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-submit-btn"
                  disabled={evaluationLoading}
                >
                  {evaluationLoading ? "Saving..." : "Save Evaluation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Challenge Management Modal */}
      {showManageChallenges && currentUser?.role === "admin" && (
        <div className="modal-overlay">
          <div className="admin-form-modal">
            <button
              className="close-btn"
              onClick={() => {
                setShowManageChallenges(false);
                setChallengeAdminMessage("");
              }}
            >
              ×
            </button>

            <div className="admin-form-heading">
              <h2>Manage Practical Challenges 🚀</h2>
              <p>Create and publish challenges for candidates.</p>
            </div>

            {challengeAdminMessage && (
              <p
                style={{
                  padding: "12px",
                  marginBottom: "15px",
                  borderRadius: "8px",
                  background: challengeAdminMessage.includes("successfully")
                    ? "#dcfce7"
                    : "#fee2e2",
                  color: challengeAdminMessage.includes("successfully")
                    ? "#166534"
                    : "#991b1b",
                }}
              >
                {challengeAdminMessage}
              </p>
            )}

            <form onSubmit={handleSaveChallenge}>
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label>Challenge Title</label>
                  <input
                    value={challengeForm.title}
                    onChange={(e) =>
                      setChallengeForm({
                        ...challengeForm,
                        title: e.target.value,
                      })
                    }
                    placeholder="e.g. Build a Login Page"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label>Job Role</label>
                  <input
                    value={challengeForm.jobRole}
                    onChange={(e) =>
                      setChallengeForm({
                        ...challengeForm,
                        jobRole: e.target.value,
                      })
                    }
                    placeholder="e.g. Frontend Developer"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label>Category</label>
                  <select
                    value={challengeForm.category}
                    onChange={(e) =>
                      setChallengeForm({
                        ...challengeForm,
                        category: e.target.value,
                      })
                    }
                  >
                    <option>Development</option>
                    <option>Design</option>
                    <option>Data Science</option>
                    <option>Testing</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="admin-field">
                  <label>Difficulty</label>
                  <select
                    value={challengeForm.difficulty}
                    onChange={(e) =>
                      setChallengeForm({
                        ...challengeForm,
                        difficulty: e.target.value,
                      })
                    }
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div className="admin-field">
                  <label>Points</label>
                  <input
                    type="number"
                    min="1"
                    value={challengeForm.points}
                    onChange={(e) =>
                      setChallengeForm({
                        ...challengeForm,
                        points: e.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="admin-field" style={{ marginTop: "16px" }}>
                <label>Challenge Description</label>
                <textarea
                  value={challengeForm.description}
                  onChange={(e) =>
                    setChallengeForm({
                      ...challengeForm,
                      description: e.target.value,
                    })
                  }
                  placeholder="Explain what the candidate needs to do..."
                  rows="3"
                  required
                />
              </div>

              <div className="admin-field" style={{ marginTop: "16px" }}>
                <label>Instructions</label>
                <textarea
                  value={challengeForm.instructions}
                  onChange={(e) =>
                    setChallengeForm({
                      ...challengeForm,
                      instructions: e.target.value,
                    })
                  }
                  placeholder={
                    "Enter one instruction per line:\nCreate a responsive page\nAdd a navigation bar\nUse React components"
                  }
                  rows="4"
                  required
                />
                <small>Enter each instruction on a new line.</small>
              </div>

              <div className="admin-field" style={{ marginTop: "16px" }}>
                <label>Expected Output</label>
                <textarea
                  value={challengeForm.expectedOutput}
                  onChange={(e) =>
                    setChallengeForm({
                      ...challengeForm,
                      expectedOutput: e.target.value,
                    })
                  }
                  placeholder="Describe the expected result..."
                  rows="3"
                />
              </div>

              <div className="admin-field" style={{ marginTop: "16px" }}>
                <label>Evaluation Criteria</label>
                <textarea
                  value={challengeForm.evaluationCriteria}
                  onChange={(e) =>
                    setChallengeForm({
                      ...challengeForm,
                      evaluationCriteria: e.target.value,
                    })
                  }
                  placeholder={
                    "Enter one criterion per line:\nCode quality\nResponsive design\nCorrect functionality"
                  }
                  rows="4"
                  required
                />
                <small>Enter each criterion on a new line.</small>
              </div>

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="admin-cancel-btn"
                  onClick={() => {
                    setShowManageChallenges(false);
                    setChallengeAdminMessage("");
                  }}
                >
                  Close
                </button>

                <button
                  type="submit"
                  className="admin-submit-btn"
                  disabled={challengeAdminLoading}
                >
                  {challengeAdminLoading
                    ? "Publishing..."
                    : "Publish Challenge"}
                </button>
              </div>
            </form>

            <div style={{ marginTop: "30px" }}>
              <h3>Published Challenges ({challenges.length})</h3>

              {challengeAdminLoading ? (
                <p style={{ marginTop: "12px" }}>Please wait...</p>
              ) : challenges.length === 0 ? (
                <p style={{ color: "#64748b", marginTop: "12px" }}>
                  No challenges published yet.
                </p>
              ) : (
                challenges.map((challenge) => (
                  <div
                    key={challenge._id}
                    style={{
                      padding: "15px",
                      marginTop: "12px",
                      border: "1px solid #e2e8f0",
                      borderRadius: "10px",
                    }}
                  >
                    <h4>{challenge.title}</h4>
                    <p style={{ color: "#64748b", marginTop: "5px" }}>
                      {challenge.jobRole} · {challenge.difficulty} ·{" "}
                      {challenge.points} Points
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Job Form */}
      {showJobForm && currentUser?.role === "admin" && (
        <div className="modal-overlay">
          <div className="admin-form-modal">
            <button
              className="close-btn"
              onClick={() => {
                setShowJobForm(false);
                setEditingJobId(null);
                setShowAdminDashboard(true);
              }}
            >
              ×
            </button>

            <div className="admin-form-heading">
              <h2>{editingJobId !== null ? "Edit Job" : "Post a New Job"}</h2>
              <p>Fill in the details below to manage a job vacancy.</p>
            </div>

            <form onSubmit={handleSaveJob} className="admin-job-form">
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label>Job Role</label>
                  <input
                    value={jobForm.role}
                    onChange={(e) =>
                      setJobForm({ ...jobForm, role: e.target.value })
                    }
                    placeholder="e.g. Frontend Developer"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label>Company Name</label>
                  <input
                    value={jobForm.company}
                    onChange={(e) =>
                      setJobForm({ ...jobForm, company: e.target.value })
                    }
                    placeholder="Enter company name"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label>Location</label>
                  <input
                    value={jobForm.location}
                    onChange={(e) =>
                      setJobForm({ ...jobForm, location: e.target.value })
                    }
                    placeholder="e.g. Hyderabad"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label>Job Type</label>
                  <select
                    value={jobForm.type}
                    onChange={(e) =>
                      setJobForm({ ...jobForm, type: e.target.value })
                    }
                  >
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Internship</option>
                    <option>Remote</option>
                  </select>
                </div>

                <div className="admin-field">
                  <label>Salary</label>
                  <input
                    value={jobForm.salary}
                    onChange={(e) =>
                      setJobForm({ ...jobForm, salary: e.target.value })
                    }
                    placeholder="e.g. ₹3-5 LPA"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label>Category</label>
                  <select
                    value={jobForm.category}
                    onChange={(e) =>
                      setJobForm({ ...jobForm, category: e.target.value })
                    }
                  >
                    <option>Development</option>
                    <option>Design</option>
                    <option>Data Science</option>
                    <option>Marketing</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="admin-field" style={{ marginTop: "16px" }}>
                <label>Required Skills</label>
                <textarea
                  value={jobForm.requiredSkills}
                  onChange={(e) =>
                    setJobForm({
                      ...jobForm,
                      requiredSkills: e.target.value,
                    })
                  }
                  placeholder="Example: HTML, CSS, JavaScript, React"
                  rows="3"
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #d1d5db",
                    borderRadius: "8px",
                    font: "inherit",
                  }}
                />
                <small>Enter each skill separately using commas.</small>
              </div>

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="admin-cancel-btn"
                  onClick={() => {
                    setShowJobForm(false);
                    setEditingJobId(null);
                    setShowAdminDashboard(true);
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="admin-submit-btn">
                  {editingJobId !== null ? "Update Job" : "Post Job"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Practical Challenge Arena */}
      {showChallengeArena && currentUser && (
        <div className="modal-overlay">
          <div className="modal" style={styles.modal}>
            <button
              className="close-btn"
              onClick={() => {
                setShowChallengeArena(false);
                setSelectedChallenge(null);
                setChallengeMessage("");
              }}
            >
              ×
            </button>

            <p style={{ color: "#2563eb", fontWeight: "bold", fontSize: "13px" }}>
              JOBCONNECT PRACTICAL CHALLENGE ARENA
            </p>

            <h2 style={{ marginTop: "8px" }}>Test Your Real-World Skills 🚀</h2>

            <p style={{ ...styles.muted, marginTop: "8px" }}>
              Practice job-related tasks and demonstrate your practical skills
              to employers.
            </p>

            {challengeLoading && (
              <p style={{ marginTop: "15px" }}>Loading... Please wait.</p>
            )}

            {challengeMessage && (
              <p
                style={{
                  marginTop: "15px",
                  padding: "12px",
                  borderRadius: "8px",
                  background: challengeMessage.includes("successfully")
                    ? "#dcfce7"
                    : "#fef2f2",
                  color: challengeMessage.includes("successfully")
                    ? "#166534"
                    : "#b91c1c",
                }}
              >
                {challengeMessage}
              </p>
            )}

            {!selectedChallenge ? (
              <>
                <h3 style={{ marginTop: "24px" }}>
                  Available Challenges ({challenges.length})
                </h3>

                {challenges.length === 0 && !challengeLoading ? (
                  <p style={styles.muted}>No challenges available yet.</p>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "15px",
                      marginTop: "15px",
                    }}
                  >
                    {challenges.map((challenge) => (
                      <div
                        key={challenge._id}
                        style={{
                          padding: "18px",
                          border: "1px solid #e2e8f0",
                          borderRadius: "12px",
                          background: "#f8fafc",
                        }}
                      >
                        <span
                          style={{
                            background: "#e0e7ff",
                            color: "#3730a3",
                            padding: "5px 10px",
                            borderRadius: "20px",
                            fontSize: "12px",
                          }}
                        >
                          {challenge.difficulty}
                        </span>

                        <h3 style={{ margin: "14px 0 8px" }}>
                          {challenge.title}
                        </h3>

                        <p style={styles.muted}>{challenge.jobRole}</p>
                        <p style={{ marginTop: "8px", fontSize: "13px" }}>
                          Category: {challenge.category}
                        </p>
                        <p style={{ marginTop: "8px" }}>
                          ⭐ {challenge.points} Points
                        </p>

                        <button
                          className="apply-btn"
                          style={{ width: "100%", marginTop: "15px" }}
                          onClick={() => {
                            setSelectedChallenge(challenge);
                            setChallengeAnswer("");
                            setChallengeMessage("");
                          }}
                        >
                          View Challenge
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div style={styles.section}>
                  <h3>📋 My Challenge History</h3>

                  {challengeSubmissions.length === 0 ? (
                    <p style={{ ...styles.muted, marginTop: "12px" }}>
                      You haven't submitted any challenges yet.
                    </p>
                  ) : (
                    challengeSubmissions.map((submission) => (
                      <div key={submission._id} style={styles.roadmapCard}>
                        <h4>{submission.challengeId?.title || "Challenge"}</h4>
                        <p style={{ marginTop: "7px" }}>
                          Status: <strong>{submission.status}</strong>
                        </p>
                        <p>Score: {submission.score}/100</p>
                        <p style={styles.muted}>{submission.feedback}</p>
                        <small style={styles.muted}>
                          Submitted:{" "}
                          {new Date(submission.createdAt).toLocaleDateString()}
                        </small>
                      </div>
                    ))
                  )}
                </div>
              </>
            ) : (
              <div style={styles.section}>
                <button
                  className="admin-cancel-btn"
                  onClick={() => {
                    setSelectedChallenge(null);
                    setChallengeMessage("");
                  }}
                >
                  ← Back to Challenges
                </button>

                <h2 style={{ marginTop: "20px" }}>
                  {selectedChallenge.title}
                </h2>

                <p style={{ ...styles.muted, marginTop: "8px" }}>
                  {selectedChallenge.description}
                </p>

                <p style={{ marginTop: "15px" }}>
                  <strong>Job Role:</strong> {selectedChallenge.jobRole}
                </p>
                <p>
                  <strong>Difficulty:</strong> {selectedChallenge.difficulty}
                </p>
                <p>
                  <strong>Points:</strong> {selectedChallenge.points}
                </p>

                <h4 style={{ marginTop: "22px" }}>Instructions</h4>
                <ol style={{ paddingLeft: "22px", lineHeight: 2 }}>
                  {(selectedChallenge.instructions || []).map(
                    (instruction, index) => (
                      <li key={index}>{instruction}</li>
                    )
                  )}
                </ol>

                {selectedChallenge.expectedOutput && (
                  <div style={styles.roadmapCard}>
                    <h4>Expected Output</h4>
                    <p style={{ marginTop: "8px" }}>
                      {selectedChallenge.expectedOutput}
                    </p>
                  </div>
                )}

                <h4 style={{ marginTop: "20px" }}>Evaluation Criteria</h4>
                <ul style={{ paddingLeft: "22px", lineHeight: 2 }}>
                  {(selectedChallenge.evaluationCriteria || []).map(
                    (criteria, index) => (
                      <li key={index}>{criteria}</li>
                    )
                  )}
                </ul>

                <form
                  onSubmit={handleChallengeSubmit}
                  style={{ marginTop: "22px" }}
                >
                  <label>Your Answer / Code / Project Explanation</label>
                  <textarea
                    value={challengeAnswer}
                    onChange={(e) => setChallengeAnswer(e.target.value)}
                    placeholder="Write your solution here..."
                    rows="9"
                    required
                    style={{
                      width: "100%",
                      padding: "13px",
                      marginTop: "10px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "9px",
                      font: "inherit",
                      resize: "vertical",
                    }}
                  />

                  <button
                    type="submit"
                    className="apply-btn"
                    disabled={challengeLoading}
                    style={{ width: "100%", marginTop: "15px" }}
                  >
                    {challengeLoading
                      ? "Submitting..."
                      : "Submit My Challenge"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CareerFit Lab */}
      {showCareerFit && currentUser && (
        <div className="modal-overlay">
          <div className="modal" style={styles.modal}>
            <button
              className="close-btn"
              onClick={() => setShowCareerFit(false)}
            >
              ×
            </button>

            <p
              style={{
                color: "#2563eb",
                fontWeight: "bold",
                marginBottom: "8px",
              }}
            >
              JOBCONNECT CAREER TOOL
            </p>

            <h2>CareerFit Lab</h2>
            <p style={{ ...styles.muted, marginBottom: "20px" }}>
              Build your skill profile to discover your career readiness and
              learning path.
            </p>

            {skillProfileLoading && (
              <p style={{ marginBottom: "12px" }}>
                Loading / saving your profile...
              </p>
            )}

            <form onSubmit={handleSaveSkillProfile}>
              <label>Technical Skills</label>
              <textarea
                value={skillProfile.skills}
                onChange={(e) =>
                  setSkillProfile({ ...skillProfile, skills: e.target.value })
                }
                placeholder="Example: HTML, CSS, JavaScript, React, Node.js"
                rows="3"
                style={{
                  width: "100%",
                  padding: "12px",
                  margin: "8px 0 16px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  font: "inherit",
                }}
                required
              />

              <label>Experience Level</label>
              <select
                value={skillProfile.experienceLevel}
                onChange={(e) =>
                  setSkillProfile({
                    ...skillProfile,
                    experienceLevel: e.target.value,
                  })
                }
                style={{
                  width: "100%",
                  padding: "12px",
                  margin: "8px 0 16px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                }}
              >
                <option value="Fresher">Fresher</option>
                <option value="Entry Level">Entry Level</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Experienced">Experienced</option>
              </select>

              <label>Years of Experience</label>
              <input
                type="number"
                min="0"
                value={skillProfile.yearsOfExperience}
                onChange={(e) =>
                  setSkillProfile({
                    ...skillProfile,
                    yearsOfExperience: e.target.value,
                  })
                }
                style={{
                  width: "100%",
                  padding: "12px",
                  margin: "8px 0 16px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                }}
              />

              <label>Preferred Job Roles</label>
              <input
                type="text"
                value={skillProfile.preferredRoles}
                onChange={(e) =>
                  setSkillProfile({
                    ...skillProfile,
                    preferredRoles: e.target.value,
                  })
                }
                placeholder="Example: Frontend Developer, MERN Stack Developer"
                style={{
                  width: "100%",
                  padding: "12px",
                  margin: "8px 0 16px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                }}
              />

              <label>Career Goals</label>
              <textarea
                value={skillProfile.careerGoals}
                onChange={(e) =>
                  setSkillProfile({
                    ...skillProfile,
                    careerGoals: e.target.value,
                  })
                }
                placeholder="Tell us what you want to achieve in your career..."
                rows="3"
                style={{
                  width: "100%",
                  padding: "12px",
                  margin: "8px 0 16px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  font: "inherit",
                }}
              />

              {skillProfileMessage && (
                <p
                  style={{
                    color: skillProfileMessage.includes("successfully")
                      ? "green"
                      : "red",
                    margin: "8px 0 16px",
                  }}
                >
                  {skillProfileMessage}
                </p>
              )}

              <button
                type="submit"
                className="apply-btn"
                disabled={skillProfileLoading}
                style={{ width: "100%" }}
              >
                {skillProfileLoading
                  ? "Please wait..."
                  : "Save My Career Profile"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="hero" id="home">
        <p className="tagline">YOUR CAREER STARTS HERE</p>

        <h1>
          Find Your <span>Dream Job</span>
          <br />
          Build Your Future
        </h1>

        <p className="hero-text">
          Discover exciting job opportunities and internships. Take the next
          step in your career with JobConnect.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Job title or company"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button
            onClick={() =>
              document.getElementById("jobs")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Search Jobs
          </button>
        </div>

        <p className="popular">
          Popular: React Developer, Java, Python, Internships
        </p>
      </section>

      {/* Categories */}
      <section className="categories" id="categories">
        <h2>Explore Job Categories</h2>
        <p>Find opportunities that match your skills.</p>

        <div className="category-list">
          {["All", "Development", "Design", "Data Science"].map((item) => (
            <button
              key={item}
              className={category === item ? "category active" : "category"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* Jobs */}
      <section className="jobs" id="jobs">
        <h2>Featured Jobs</h2>
        <p>Explore the latest opportunities.</p>

        <div className="job-list">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div className="job-card" key={job._id || job.role}>
                <div className="job-icon">💼</div>
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>

                <div className="job-details">
                  <span>📍 {job.location}</span>
                  <span>🕒 {job.type}</span>
                </div>

                <p className="salary">{job.salary}</p>

                <button
                  className="apply-btn"
                  onClick={() => handleViewJob(job)}
                >
                  View Details
                </button>
              </div>
            ))
          ) : (
            <p className="no-jobs">No jobs found. Try another search.</p>
          )}
        </div>
      </section>

      {/* Job Details Modal */}
      {selectedJob && !showApplicationForm && (
        <div className="modal-overlay">
          <div className="modal" style={styles.modal}>
            <button
              className="close-btn"
              onClick={() => {
                setSelectedJob(null);
                setLearningRoadmap([]);
                setRoadmapMessage("");
              }}
            >
              ×
            </button>

            <div style={{ paddingRight: "22px" }}>
              <p
                style={{
                  color: "#2563eb",
                  fontWeight: "bold",
                  fontSize: "13px",
                  marginBottom: "8px",
                }}
              >
                JOB OPPORTUNITY
              </p>

              <h2 style={{ marginBottom: "5px" }}>{selectedJob.role}</h2>
              <h3 style={{ color: "#64748b", marginBottom: "18px" }}>
                {selectedJob.company}
              </h3>

              <p style={{ marginBottom: "8px" }}>
                <strong>Location:</strong> {selectedJob.location}
              </p>
              <p style={{ marginBottom: "8px" }}>
                <strong>Job Type:</strong> {selectedJob.type}
              </p>
              <p style={{ marginBottom: "8px" }}>
                <strong>Salary:</strong> {selectedJob.salary}
              </p>
              <p>
                <strong>Category:</strong> {selectedJob.category}
              </p>
            </div>

            {/* Skill Gap Analysis */}
            <div
              style={{
                ...styles.section,
                background: "#f8fbff",
                borderColor: "#dbeafe",
              }}
            >
              <h3 style={{ marginBottom: "8px" }}>
                🎯 CareerFit Skill Gap Analysis
              </h3>

              <p style={{ ...styles.muted, marginBottom: "18px" }}>
                See how your skills match this job's requirements.
              </p>

              {skillGapLoading ? (
                <p>Checking your skills...</p>
              ) : !currentUser ? (
                <div>
                  <p>
                    Login and create your CareerFit profile to check your job
                    readiness.
                  </p>
                  <button
                    className="apply-btn"
                    style={{ marginTop: "12px" }}
                    onClick={() => {
                      setSelectedJob(null);
                      openAuth("login");
                    }}
                  >
                    Login to Check Skills
                  </button>
                </div>
              ) : !skillProfile.skills.trim() ? (
                <div>
                  <p>
                    Your CareerFit profile does not contain any skills yet. Add
                    your skills to see your job readiness.
                  </p>
                  <button
                    className="apply-btn"
                    style={{ marginTop: "12px" }}
                    onClick={() => {
                      setSelectedJob(null);
                      handleOpenCareerFit();
                    }}
                  >
                    Create CareerFit Profile
                  </button>
                </div>
              ) : (() => {
                  const analysis = getSkillAnalysis(selectedJob);

                  if (analysis.requiredSkills.length === 0) {
                    return (
                      <p>
                        The admin has not added required skills for this job yet.
                      </p>
                    );
                  }

                  return (
                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "10px",
                        }}
                      >
                        <strong>Your Job Readiness</strong>
                        <strong
                          style={{
                            fontSize: "23px",
                            color:
                              analysis.percentage >= 70
                                ? "#16a34a"
                                : analysis.percentage >= 40
                                  ? "#d97706"
                                  : "#dc2626",
                          }}
                        >
                          {analysis.percentage}%
                        </strong>
                      </div>

                      <div style={styles.progressTrack}>
                        <div
                          style={{
                            width: `${analysis.percentage}%`,
                            height: "100%",
                            borderRadius: "20px",
                            background:
                              analysis.percentage >= 70
                                ? "#16a34a"
                                : analysis.percentage >= 40
                                  ? "#f59e0b"
                                  : "#ef4444",
                            transition: "width 0.4s ease",
                          }}
                        />
                      </div>

                      <p
                        style={{
                          textAlign: "center",
                          margin: "14px 0",
                          color: "#64748b",
                        }}
                      >
                        You match{" "}
                        <strong>
                          {analysis.matchedSkills.length} out of{" "}
                          {analysis.requiredSkills.length}
                        </strong>{" "}
                        required skills.
                      </p>

                      <div style={{ marginTop: "16px" }}>
                        <h4 style={{ color: "#16a34a", marginBottom: "8px" }}>
                          ✓ Matched Skills
                        </h4>

                        {analysis.matchedSkills.length > 0 ? (
                          <div>
                            {analysis.matchedSkills.map((skill) => (
                              <span
                                key={skill}
                                style={{
                                  ...styles.skillPill,
                                  background: "#dcfce7",
                                  color: "#166534",
                                }}
                              >
                                ✓ {skill}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p style={styles.muted}>
                            No matching skills found yet.
                          </p>
                        )}
                      </div>

                      <div style={{ marginTop: "16px" }}>
                        <h4 style={{ color: "#dc2626", marginBottom: "8px" }}>
                          ✗ Skills to Improve
                        </h4>

                        {analysis.missingSkills.length > 0 ? (
                          <div>
                            {analysis.missingSkills.map((skill) => (
                              <span
                                key={skill}
                                style={{
                                  ...styles.skillPill,
                                  background: "#fee2e2",
                                  color: "#991b1b",
                                }}
                              >
                                + {skill}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p style={styles.muted}>
                            Excellent! You have all the listed skills.
                          </p>
                        )}
                      </div>

                      <p
                        style={{
                          ...styles.muted,
                          marginTop: "16px",
                          fontSize: "13px",
                        }}
                      >
                        This percentage measures skill overlap only. It is not a
                        guarantee of selection.
                      </p>
                    </div>
                  );
                })()}
            </div>

            {/* Learning Roadmap */}
            {currentUser && skillProfile.skills.trim() && (
              <div
                style={{
                  ...styles.section,
                  borderColor: "#c7d2fe",
                  background: "#ffffff",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <p
                      style={{
                        color: "#4f46e5",
                        fontSize: "12px",
                        fontWeight: "bold",
                        letterSpacing: "1px",
                        marginBottom: "7px",
                      }}
                    >
                      YOUR CAREER DEVELOPMENT PLAN
                    </p>

                    <h3 style={{ fontSize: "21px", marginBottom: "7px" }}>
                      🚀 Personalized Learning Roadmap
                    </h3>

                    <p style={styles.muted}>
                      Build the skills required for {selectedJob.role}.
                    </p>
                  </div>

                  <span
                    style={{
                      background: "#eef2ff",
                      color: "#4338ca",
                      borderRadius: "20px",
                      padding: "7px 12px",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    {learningRoadmap.length} Learning Tasks
                  </span>
                </div>

                {learningRoadmap.length > 0 && (
                  <div style={{ marginTop: "22px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "9px",
                        gap: "10px",
                      }}
                    >
                      <strong>Overall Learning Progress</strong>
                      <strong style={{ color: "#4f46e5" }}>
                        {roadmapPercentage}%
                      </strong>
                    </div>

                    <div style={styles.progressTrack}>
                      <div
                        style={{
                          width: `${roadmapPercentage}%`,
                          height: "100%",
                          background: "#4f46e5",
                          borderRadius: "20px",
                          transition: "width 0.4s ease",
                        }}
                      />
                    </div>

                    <p
                      style={{
                        ...styles.muted,
                        fontSize: "13px",
                        marginTop: "8px",
                      }}
                    >
                      {completedRoadmap} of {learningRoadmap.length} skills
                      completed
                    </p>
                  </div>
                )}

                {roadmapMessage && (
                  <p
                    style={{
                      marginTop: "16px",
                      padding: "11px 13px",
                      borderRadius: "8px",
                      background:
                        roadmapMessage.includes("ready") ||
                        roadmapMessage.includes("Excellent")
                          ? "#f0fdf4"
                          : "#fef2f2",
                      color:
                        roadmapMessage.includes("ready") ||
                        roadmapMessage.includes("Excellent")
                          ? "#166534"
                          : "#b91c1c",
                      fontSize: "14px",
                    }}
                  >
                    {roadmapMessage}
                  </p>
                )}

                {learningRoadmap.length === 0 ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "25px 12px",
                      marginTop: "15px",
                      border: "1px dashed #cbd5e1",
                      borderRadius: "12px",
                      background: "#f8fafc",
                    }}
                  >
                    <div style={{ fontSize: "34px", marginBottom: "10px" }}>
                      📚
                    </div>
                    <h4 style={{ marginBottom: "7px" }}>
                      Your learning journey starts here
                    </h4>
                    <p style={styles.muted}>
                      Generate a roadmap to get topics and practical projects
                      for the skills you need to improve.
                    </p>
                  </div>
                ) : (
                  <div style={{ marginTop: "12px" }}>
                    {learningRoadmap.map((item, index) => (
                      <div
                        key={item._id || `${item.skill}-${index}`}
                        style={{
                          ...styles.roadmapCard,
                          borderColor: item.completed ? "#bbf7d0" : "#e2e8f0",
                          background: item.completed ? "#f0fdf4" : "#f8fafc",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                            flexWrap: "wrap",
                            marginBottom: "13px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                            }}
                          >
                            <span
                              style={{
                                width: "30px",
                                height: "30px",
                                display: "grid",
                                placeItems: "center",
                                borderRadius: "50%",
                                background: "#e0e7ff",
                                color: "#4338ca",
                                fontWeight: "bold",
                                fontSize: "13px",
                              }}
                            >
                              {index + 1}
                            </span>
                            <h4 style={{ fontSize: "16px" }}>{item.skill}</h4>
                          </div>

                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: "bold",
                              color: item.completed ? "#15803d" : "#d97706",
                            }}
                          >
                            {item.completed ? "✓ Completed" : "In Progress"}
                          </span>
                        </div>

                        <p
                          style={{
                            fontWeight: "bold",
                            fontSize: "13px",
                            marginBottom: "8px",
                          }}
                        >
                          Topics to Learn
                        </p>

                        <ul
                          style={{
                            paddingLeft: "22px",
                            lineHeight: 1.9,
                            color: "#475569",
                            fontSize: "14px",
                          }}
                        >
                          {(item.topics || []).map((topic, topicIndex) => (
                            <li key={topicIndex}>{topic}</li>
                          ))}
                        </ul>

                        <div
                          style={{
                            marginTop: "15px",
                            padding: "12px",
                            background: "#eef2ff",
                            borderRadius: "9px",
                          }}
                        >
                          <p
                            style={{
                              fontSize: "12px",
                              fontWeight: "bold",
                              color: "#4338ca",
                              marginBottom: "5px",
                            }}
                          >
                            PRACTICAL PROJECT
                          </p>
                          <p style={{ fontSize: "14px", color: "#334155" }}>
                            {item.project}
                          </p>
                        </div>

                        <label
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "9px",
                            marginTop: "15px",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: "bold",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={Boolean(item.completed)}
                            disabled={!item._id}
                            onChange={(e) =>
                              handleRoadmapProgress(
                                item._id,
                                e.target.checked
                              )
                            }
                            style={{
                              width: "17px",
                              height: "17px",
                              accentColor: "#4f46e5",
                            }}
                          />
                          Mark this skill as completed
                        </label>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  className="apply-btn"
                  style={{
                    width: "100%",
                    marginTop: "20px",
                    padding: "13px",
                  }}
                  disabled={roadmapLoading}
                  onClick={() => handleGenerateRoadmap(selectedJob)}
                >
                  {roadmapLoading
                    ? "Generating Your Roadmap..."
                    : learningRoadmap.length > 0
                      ? "↻ Regenerate Learning Roadmap"
                      : "Generate My Learning Roadmap"}
                </button>
              </div>
            )}

            <button
              className="apply-btn"
              style={{ width: "100%", marginTop: "20px", padding: "14px" }}
              onClick={() => {
                if (!currentUser) {
                  setSelectedJob(null);
                  openAuth("login");
                  return;
                }

                setShowApplicationForm(true);
              }}
            >
              Apply Now
            </button>
          </div>
        </div>
      )}

      {/* Application Form */}
      {showApplicationForm && selectedJob && currentUser && (
        <div className="modal-overlay">
          <div className="modal">
            <button
              className="close-btn"
              onClick={() => {
                setShowApplicationForm(false);
                setSelectedJob(null);
              }}
            >
              ×
            </button>

            <h2>Apply for {selectedJob.role}</h2>
            <p>{selectedJob.company}</p>

            <form onSubmit={handleApplicationSubmit}>
              <label>Full Name</label>
              <input type="text" value={currentUser.fullName} readOnly />

              <label>Email Address</label>
              <input type="email" value={currentUser.email} readOnly />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                required
              />

              <label>Upload Resume</label>
              <input
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                required
              />

              <button
                type="submit"
                className="apply-btn"
                disabled={applicationLoading}
              >
                {applicationLoading ? "Submitting..." : "Submit Application"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Login / Signup */}
      {showAuth && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={() => setShowAuth(false)}>
              ×
            </button>

            <h2>{authMode === "login" ? "Welcome Back" : "Create Account"}</h2>

            <p>
              {authMode === "login"
                ? "Login to continue to JobConnect"
                : "Sign up to find your dream job"}
            </p>

            <form onSubmit={handleAuth}>
              {authMode === "signup" && (
                <>
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </>
              )}

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {authMessage && (
                <p style={{ color: authError ? "red" : "green" }}>
                  {authMessage}
                </p>
              )}

              <button type="submit" className="apply-btn" disabled={loading}>
                {loading
                  ? "Please wait..."
                  : authMode === "login"
                    ? "Login"
                    : "Create Account"}
              </button>
            </form>

            <p>
              {authMode === "login"
                ? "Don't have an account? "
                : "Already have an account? "}

              <span
                style={{
                  color: "#2563eb",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
                onClick={() =>
                  openAuth(authMode === "login" ? "signup" : "login")
                }
              >
                {authMode === "login" ? "Sign Up" : "Login"}
              </span>
            </p>
          </div>
        </div>
      )}

      {/* My Applications */}
      {showMyApplications && (
        <div className="modal-overlay">
          <div className="modal">
            <button
              className="close-btn"
              onClick={() => setShowMyApplications(false)}
            >
              ×
            </button>

            <h2>My Applications</h2>

            {myApplications.length === 0 ? (
              <p>You haven't applied for any jobs yet.</p>
            ) : (
              myApplications.map((application) => (
                <div key={application._id}>
                  <h3>{application.jobRole}</h3>
                  <p>Company: {application.company}</p>
                  <p>Email: {application.email}</p>
                  <p>Resume: {application.resume}</p>
                  <p>Status: {application.status || "Pending"}</p>
                  <hr />
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Candidate Profile Modal */}
      {showCandidateProfile && (
        <div className="modal-overlay">
          <div className="modal">
            <button
              className="close-btn"
              onClick={() => {
                setShowCandidateProfile(false);
                setCandidateProfileMessage("");
              }}
            >
              ×
            </button>

            <h2>My Candidate Profile</h2>
            <p>Complete your profile to improve your job opportunities.</p>

            {candidateProfileLoading ? (
              <p>Loading profile...</p>
            ) : (
              <form onSubmit={handleSaveCandidateProfile}>
                <label>Full Name</label>
                <input
                  type="text"
                  value={candidateProfile.fullName}
                  onChange={(e) =>
                    setCandidateProfile({
                      ...candidateProfile,
                      fullName: e.target.value,
                    })
                  }
                  required
                />

                <label>Phone Number</label>
                <input
                  type="tel"
                  value={candidateProfile.phone}
                  onChange={(e) =>
                    setCandidateProfile({
                      ...candidateProfile,
                      phone: e.target.value,
                    })
                  }
                  placeholder="Enter phone number"
                />

                <label>Location</label>
                <input
                  type="text"
                  value={candidateProfile.location}
                  onChange={(e) =>
                    setCandidateProfile({
                      ...candidateProfile,
                      location: e.target.value,
                    })
                  }
                  placeholder="Enter your location"
                />

                <label>Education</label>
                <input
                  type="text"
                  value={candidateProfile.education}
                  onChange={(e) =>
                    setCandidateProfile({
                      ...candidateProfile,
                      education: e.target.value,
                    })
                  }
                  placeholder="Example: B.Tech AIML"
                />

                <label>College</label>
                <input
                  type="text"
                  value={candidateProfile.college}
                  onChange={(e) =>
                    setCandidateProfile({
                      ...candidateProfile,
                      college: e.target.value,
                    })
                  }
                  placeholder="Enter college name"
                />

                <label>Graduation Year</label>
                <input
                  type="text"
                  value={candidateProfile.graduationYear}
                  onChange={(e) =>
                    setCandidateProfile({
                      ...candidateProfile,
                      graduationYear: e.target.value,
                    })
                  }
                  placeholder="Example: 2027"
                />

                <label>Skills (comma separated)</label>
                <input
                  type="text"
                  value={candidateProfile.skills}
                  onChange={(e) =>
                    setCandidateProfile({
                      ...candidateProfile,
                      skills: e.target.value,
                    })
                  }
                  placeholder="React, JavaScript, Node.js, MongoDB"
                />

                <label>Experience</label>
                <select
                  value={candidateProfile.experience}
                  onChange={(e) =>
                    setCandidateProfile({
                      ...candidateProfile,
                      experience: e.target.value,
                    })
                  }
                >
                  <option value="Fresher">Fresher</option>
                  <option value="Experienced">Experienced</option>
                </select>

                
<label>Upload Resume (PDF)</label>

<input
  type="file"
  accept=".pdf,application/pdf"
  onChange={(e) => {
    const file = e.target.files[0];
    setResumeFile(file || null);
  }}
/>

{resumeFile && (
  <p style={styles.muted}>
    Selected file: {resumeFile.name}
  </p>
)}

<button
  type="button"
  className="login-btn"
  onClick={handleUploadResume}
  disabled={!resumeFile || candidateProfileLoading}
>
  {candidateProfileLoading ? "Uploading..." : "Upload Resume"}
</button>

{candidateProfile.resume && (
  <p>
    <a
      href={`http://localhost:5000${candidateProfile.resume}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      View Uploaded Resume
    </a>
  </p>
)}


                <label>About Me</label>
                <textarea
                  rows="4"
                  value={candidateProfile.about}
                  onChange={(e) =>
                    setCandidateProfile({
                      ...candidateProfile,
                      about: e.target.value,
                    })
                  }
                  placeholder="Tell employers about yourself..."
                />

                {candidateProfileMessage && (
                  <p
                    style={{
                      color: candidateProfileMessage.includes("successfully")
                        ? "green"
                        : "red",
                      margin: "12px 0",
                    }}
                  >
                    {candidateProfileMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="apply-btn"
                  disabled={candidateProfileLoading}
                  style={{ width: "100%" }}
                >
                  {candidateProfileLoading
                    ? "Saving..."
                    : "Save Candidate Profile"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer>
        <h2>JobConnect.</h2>
        <p>Connecting talent with opportunities.</p>
        <p>© 2026 JobConnect. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
