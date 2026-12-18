import { AbstractPowerSyncDatabase, PowerSyncBackendConnector } from "@powersync/web";

import { SyncEntry } from "@tyl/db/server/powersync-apply";

import { authClient } from "~/auth/client";

export class Connector implements PowerSyncBackendConnector {
  async fetchCredentials() {
    const { data, error } = await authClient.token();
    if (error) {
      throw new Error("no auth");
    }

    return {
      endpoint: import.meta.env.VITE_POWERSYNC_DOMAIN,
      token: data.token,
    };
  }

  async uploadData(database: AbstractPowerSyncDatabase) {
    const transaction = await database.getCrudBatch(25);

    if (!transaction) {
      return;
    }

    const mapped = transaction.crud.map(
      (op) =>
        ({
          op: op.op,
          opData: op.opData,
          table: op.table,
          id: op.id,
        }) satisfies SyncEntry,
    );

    const res = await fetch("/api/powersync/syncbatch", {
      method: "POST",
      body: JSON.stringify(mapped),
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log("res /api/powersync/syncbatch", res.status);

    await transaction.complete();

    console.log("await transaction.complete() finished");
  }
}
