import axios from "axios";

const WEBHOOK_URL =
  "https://deadlycode.app.n8n.cloud/webhook/resume-ai";

export async function analyzeResume(resumeText) {
  try {
    const { data } = await axios.post(
      WEBHOOK_URL,
      {
        resume: resumeText,
      }
    );

    return data.output ?? data;
  } catch (error) {
    console.error(error);

    throw new Error(
      error?.response?.data?.message ||
        "Unable to analyze resume."
    );
  }
}