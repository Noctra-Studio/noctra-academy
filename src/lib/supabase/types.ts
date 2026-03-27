export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'student' | 'admin'
          experience_level: 'beginner' | 'intermediate' | 'advanced' | null
          weekly_hours: number
          onboarding_completed: boolean
          onboarding_completed_at: string | null
          onboarding_path: 'beginner' | 'devops-ai' | null
          professional_role: string | null
          known_tech: string[] | null
          learning_objectives: string[] | null
          rank_theme: 'greek' | 'latin' | 'persian' | 'egyptian' | 'roman' | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'student' | 'admin'
          experience_level?: 'beginner' | 'intermediate' | 'advanced' | null
          weekly_hours?: number
          onboarding_completed?: boolean
          onboarding_completed_at?: string | null
          onboarding_path?: 'beginner' | 'devops-ai' | null
          professional_role?: string | null
          known_tech?: string[] | null
          learning_objectives?: string[] | null
          rank_theme?: 'greek' | 'latin' | 'persian' | 'egyptian' | 'roman' | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'student' | 'admin'
          experience_level?: 'beginner' | 'intermediate' | 'advanced' | null
          weekly_hours?: number
          onboarding_completed?: boolean
          onboarding_completed_at?: string | null
          onboarding_path?: 'beginner' | 'devops-ai' | null
          professional_role?: string | null
          known_tech?: string[] | null
          learning_objectives?: string[] | null
          rank_theme?: 'greek' | 'latin' | 'persian' | 'egyptian' | 'roman' | null
          created_at?: string
          updated_at?: string
        }
      }
      topic_progress: {
        Row: {
          id: string
          user_id: string
          topic_id: string
          path_id: string
          phase_id: string
          completed: boolean
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          topic_id: string
          path_id: string
          phase_id: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          topic_id?: string
          path_id?: string
          phase_id?: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      study_sessions: {
        Row: {
          id: string
          user_id: string
          path_id: string
          phase_id: string
          started_at: string
          ended_at: string | null
          duration_seconds: number | null
        }
        Insert: {
          id?: string
          user_id: string
          path_id: string
          phase_id: string
          started_at?: string
          ended_at?: string | null
          duration_seconds?: number | null
        }
        Update: {
          id?: string
          user_id?: string
          topic_id?: string
          path_id?: string
          phase_id?: string
          started_at?: string
          ended_at?: string | null
          duration_seconds?: number | null
        }
      }
      topic_notes: {
        Row: {
          id: string
          user_id: string
          topic_id: string
          note: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          topic_id: string
          note: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          topic_id?: string
          note?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_progress: {
        Args: {
          p_user_id: string
        }
        Returns: {
          topic_id: string
          path_id: string
          phase_id: string
          completed: boolean
          completed_at: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}
