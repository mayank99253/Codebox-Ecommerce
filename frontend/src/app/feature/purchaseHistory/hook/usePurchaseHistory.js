import { useDispatch } from "react-redux";
import {setPurchaseHistory, setPurchaseHistoryError, setPurchaseHistoryLoading} from '../state/purchaseHistory.state'
import { getPurchaseHistory } from "../service/purchaseHistory.api";
import { useCallback } from "react";
import { data } from "react-router-dom";
import toast from "react-hot-toast";

export const usePurchaseHistory = ()=>{
    const dispatch = useDispatch();

    const handleGetPurchaseHistory = useCallback(async () => {
        try {
            dispatch(setPurchaseHistoryError(null))
            dispatch(setPurchaseHistoryLoading(true))
            const data = await getPurchaseHistory();
            dispatch(setPurchaseHistory([...data.purchaseHistory]))
            return data.message
        } catch (error) {
            toast.error(error.message)
            dispatch(setPurchaseHistoryError(error.message))
        }finally{
            dispatch(setPurchaseHistoryLoading(false))
        }
    },[dispatch])

    return {
        handleGetPurchaseHistory
    }
}