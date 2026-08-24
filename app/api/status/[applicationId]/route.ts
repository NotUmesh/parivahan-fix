import { NextRequest, NextResponse } from 'next/server';

import { getApplication } from '@/lib/db';

type RouteContext = {
  params: Promise<{ applicationId: string }>;
};

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { applicationId } = await params;
  const applicationState = getApplication(applicationId);

  if (!applicationState) {
    return NextResponse.json({ error: 'Application not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: applicationState });
}
