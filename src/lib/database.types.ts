export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      workspace_documents: {
        Row: {
          created_at: string;
          id: string;
          module_key: string;
          owner_id: string;
          payload: Json;
          revision: number;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          module_key: string;
          owner_id: string;
          payload?: Json;
          revision?: number;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          module_key?: string;
          owner_id?: string;
          payload?: Json;
          revision?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      workspace_media_assets: {
        Row: {
          byte_size: number;
          created_at: string;
          file_name: string;
          id: string;
          mime_type: string;
          local_source_id: string | null;
          notes: string;
          object_path: string;
          owner_id: string;
          updated_at: string;
        };
        Insert: {
          byte_size: number;
          created_at?: string;
          file_name: string;
          id: string;
          mime_type: string;
          local_source_id?: string | null;
          notes?: string;
          object_path: string;
          owner_id: string;
          updated_at?: string;
        };
        Update: {
          byte_size?: number;
          created_at?: string;
          file_name?: string;
          id?: string;
          mime_type?: string;
          local_source_id?: string | null;
          notes?: string;
          object_path?: string;
          owner_id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      save_nlnm_workspace_document: {
        Args: {
          p_expected_revision: number;
          p_module_key: string;
          p_payload: Json;
        };
        Returns: {
          module_key: string;
          payload: Json;
          revision: number;
          updated_at: string;
        }[];
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
