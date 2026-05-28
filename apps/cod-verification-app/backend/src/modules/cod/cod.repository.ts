import { Injectable } from '@nestjs/common';
import { prisma } from '@aap/database';

/**
 * COD Verification data access layer.
 * All DB operations go through this repository — never call prisma directly from services.
 *
 * TODO: Add app-specific Prisma models to packages/database/prisma/schema.prisma
 */
@Injectable()
export class CodRepository {
  // TODO: Implement CRUD operations for COD rules, verification logs, etc.
}
