import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { sendChatPrompt } from "@/services/chatService";

const createMessage = (role, content, extra = {}) => ({
  id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  role,
  content,
  createdAt: new Date().toISOString(),
  ...extra,
});

const initialState = {
  currentPrompt: "",
  messages: [
    createMessage(
      "assistant",
      "Hi, I am ready. Send a prompt and I will help with your backend-connected chat flow."
    ),
  ],
  recentChats: [],
  isLoading: false,
  error: null,
};

export const submitPrompt = createAsyncThunk(
  "chat/submitPrompt",
  async (prompt, { rejectWithValue }) => {
    try {
      const response = await sendChatPrompt({
        message: prompt,
        provider: "google",
      });

      return {
        prompt,
        reply: response.reply,
        source: response.source,
      };
    } catch (error) {
      return rejectWithValue(
        error.message || "Unable to get a response from the server."
      );
    }
  }
);

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setCurrentPrompt: (state, action) => {
      state.currentPrompt = action.payload;
    },
    startNewChat: (state) => {
      state.currentPrompt = "";
      state.error = null;
      state.isLoading = false;
      state.messages = [
        createMessage(
          "assistant",
          "New chat started. Ask a question and I will respond here."
        ),
      ];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitPrompt.pending, (state, action) => {
        const prompt = action.meta.arg.trim();

        if (!prompt) {
          return;
        }

        state.isLoading = true;
        state.error = null;
        state.currentPrompt = "";
        state.messages.push(createMessage("user", prompt));
        state.recentChats = [
          prompt,
          ...state.recentChats.filter((item) => item !== prompt),
        ].slice(0, 6);
      })
      .addCase(submitPrompt.fulfilled, (state, action) => {
        state.isLoading = false;
        state.messages.push(
          createMessage("assistant", action.payload.reply, {
            source: action.payload.source,
          })
        );
      })
      .addCase(submitPrompt.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          action.payload || "Unable to get a response from the server.";
        state.messages.push(
          createMessage(
            "assistant",
            "The backend request failed. Check your API URL or server route and try again.",
            { isError: true }
          )
        );
      });
  },
});

export const { setCurrentPrompt, startNewChat } = chatSlice.actions;

export default chatSlice.reducer;
