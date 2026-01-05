import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
    try {
        const { email } = await request.json();

        if (!email) {
            return NextResponse.json(
                { error: 'Email is required' },
                { status: 400 }
            );
        }

        // Create the contact in the specified audience
        // The user identified the ID as an Audience ID, so we use contacts.create which creates/adds the contact.
        const { data, error } = await resend.contacts.create({
            email: email,
            audienceId: process.env.RESEND_SEGMENT_ID,
        });

        if (error) {
            // If contact already exists, we consider it a success for the user (they are subscribed)
            // Resend returns { name: 'application_error', message: 'Contact already exists', statusCode: 409 } (Example)
            // But strictly speaking, we check if it is NOT that error before failing.
            // However, to keep it simple and robust:
            if (error.message && error.message.includes('already exists')) {
                return NextResponse.json({ message: 'Success (Already subscribed)', data: {} });
            }

            console.error('Resend error:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ message: 'Success', data });
    } catch (error) {
        console.error('Server error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
