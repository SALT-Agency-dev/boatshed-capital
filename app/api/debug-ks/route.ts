import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    hasClientId: !!process.env.KEYSTATIC_GITHUB_CLIENT_ID,
    hasClientSecret: !!process.env.KEYSTATIC_GITHUB_CLIENT_SECRET,
    hasSecret: !!process.env.KEYSTATIC_SECRET,
    appSlug: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG ?? null,
    repoOwner: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_OWNER ?? null,
    repoName: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_NAME ?? null,
  })
}
