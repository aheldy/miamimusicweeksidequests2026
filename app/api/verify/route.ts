import { NextRequest, NextResponse } from 'next/server';
import { verifyBreadcrumb, VerificationRequest } from '@/lib/verification';

/**
 * POST /api/verify
 * Universal verification endpoint for QR scans, GPS checks, and manual codes
 */
export async function POST(request: NextRequest) {
    try {
        // Get user ID from auth (placeholder)
        const userId = request.headers.get('x-user-id'); // TODO: Replace with real auth

        if (!userId) {
            return NextResponse.json(
                { error: 'Authentication required' },
                { status: 401 }
            );
        }

        const body = await request.json();

        // Validate required fields
        const { questId, verificationPayload, timestamp, idempotencyKey } = body;

        if (!questId || !verificationPayload || !timestamp || !idempotencyKey) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Build verification request
        const verificationReq: VerificationRequest = {
            userId,
            questId,
            breadcrumbId: body.breadcrumbId,
            verificationPayload,
            timestamp,
            idempotencyKey,
        };

        // Execute verification logic
        const result = await verifyBreadcrumb(verificationReq);

        if (!result.success) {
            return NextResponse.json(result, { status: 400 });
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error verifying breadcrumb:', error);
        return NextResponse.json(
            { error: 'Verification failed' },
            { status: 500 }
        );
    }
}
