export interface VerificationRequest {
    userId: string;
    questId: string;
    breadcrumbId?: string;
    verificationPayload: any;
    timestamp: string;
    idempotencyKey: string;
}

export type VerificationResult = {
    success: boolean;
    message?: string;
    data?: any;
};

export async function verifyBreadcrumb(
    req: VerificationRequest
): Promise<VerificationResult> {
    console.log("Mock verification:", req);
    return {
        success: true,
        message: "Verified (Stub)",
    };
}
