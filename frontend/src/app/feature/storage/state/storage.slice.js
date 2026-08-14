import { createSlice } from "@reduxjs/toolkit"

export const storageSlice = createSlice({
    name: 'storage',
    initialState: {
        uploadKey: null,
        uploadKeyLoading: false,
        uploadKeyError: null,

        downloadUrl: null,
        downloadUrlLoading: false,
        downloadUrlError: null,
    },
    reducers: {
        setUploadKey: (state, action) => { state.uploadKey = action.payload },
        setUploadKeyLoading: (state, action) => { state.uploadKeyLoading = action.payload },
        setUploadKeyError: (state, action) => { state.uploadKeyError = action.payload },

        setDownloadUrl: (state, action) => { state.downloadUrl = action.payload },
        setDownloadUrlError: (state, action) => { state.downloadUrlError = action.payload },
        setDownloadUrlLoading: (state, action) => { state.downloadUrlLoading = action.payload },
    },
})

export const { setDownloadUrl, setDownloadUrlError, setDownloadUrlLoading, setUploadKey, setUploadKeyError, setUploadKeyLoading } = storageSlice.actions
export default storageSlice.reducer
