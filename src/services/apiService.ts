import axios, {AxiosInstance} from 'axios';
import {
  EducationalContentResponse,
  TinuResponse,
  ApiResponse,
  EducationalCard,
  FlashCard,
  TinuCard,
  TinuChip
} from '../types';

const API_BASE_URL = 'https://genai-images-4ea9c0ca90c8.herokuapp.com';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request body for /p13n_answers
const EDUCATIONAL_CONTENT_BODY = {
  module_id: "1",
  parent_id: "EXAMPLEPARENT",
  child_id: "EXAMPLECHILD",
  responses: [
    {
      question_id: "q006_tantrums",
      selected_choice_ids: ["choice_b", "choice_c"],
      open_response_text: "",
      timestamp: "2025-10-14T07:25:31.482Z"
    },
    {
      question_id: "q009_language_dev",
      selected_choice_ids: ["choice_c", "choice_a"],
      open_response_text: "",
      timestamp: "2025-10-14T07:25:31.482Z"
    },
    {
      question_id: "q008_development_concerns",
      selected_choice_ids: ["open_response"],
      open_response_text: "His cognitive abilities being stunted by overuse of mobiles",
      timestamp: "2025-10-14T07:25:31.482Z"
    }
  ]
};

interface EducationalContentResult extends ApiResponse<EducationalContentResponse> {
  dykCards: EducationalCard[];
  flashCards: FlashCard[];
}

interface TinuActivationResult extends ApiResponse<TinuResponse> {
  cards: TinuCard[];
  chips: TinuChip[];
  contextLabel: string;
}

class ApiService {
  /**
   * Fetch educational content (Did You Know cards and Flash Cards)
   */
  async fetchEducationalContent(): Promise<EducationalContentResult> {
    try {
      const response = await apiClient.post<EducationalContentResponse>('/p13n_answers', EDUCATIONAL_CONTENT_BODY);
      return {
        success: true,
        data: response.data,
        dykCards: response.data.dyk_cards || [],
        flashCards: response.data.flash_cards || []
      };
    } catch (error: any) {
      console.error('Error fetching educational content:', error);
      return {
        success: false,
        error: error.message,
        dykCards: [],
        flashCards: []
      };
    }
  }

  /**
   * Activate Tinu bottom sheet with specific context
   */
  async activateTinu(context: string = 'flash_card', topic: string = 'nutrition_impacts_mood'): Promise<TinuActivationResult> {
    try {
      const requestBody = {
        child_id: "EXAMPLECHILD",
        context: context,
        module_id: "1",
        topic: topic
      };

      const response = await apiClient.post<TinuResponse>('/activate_tinu', requestBody);
      return {
        success: true,
        data: response.data,
        cards: response.data.cards || [],
        chips: response.data.chips || [],
        contextLabel: response.data.context_label || ''
      };
    } catch (error: any) {
      console.error('Error activating Tinu:', error);
      return {
        success: false,
        error: error.message,
        cards: [],
        chips: [],
        contextLabel: ''
      };
    }
  }

  /**
   * Generic API call handler with retry logic
   */
  async callWithRetry<T>(apiCall: () => Promise<T>, retries: number = 2): Promise<T> {
    for (let i = 0; i <= retries; i++) {
      try {
        return await apiCall();
      } catch (error) {
        if (i === retries) {
          throw error;
        }
        // Wait before retrying (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
      }
    }
    throw new Error('Max retries exceeded');
  }
}

export default new ApiService();
