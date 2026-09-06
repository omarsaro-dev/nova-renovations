import { getOpsConfig } from '@/lib/ops-config'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  const config = await getOpsConfig()
  return Response.json(config, { status: 200 })
}
