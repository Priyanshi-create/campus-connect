declare module "@caffeineai/object-storage" {
  import type { HttpAgent } from "@icp-sdk/core/agent";
  import type { ExternalBlob as BackendExternalBlob } from "../backend";

  export type ExternalBlob = BackendExternalBlob;

  export class StorageClient {
    constructor(
      bucket: string,
      storageGatewayUrl: string,
      backendCanisterId: string,
      projectId: string,
      agent: HttpAgent,
    );
    putFile(
      blobBytes: Uint8Array,
      onProgress?: (percentage: number) => void,
    ): Promise<{ hash: string }>;
    getDirectURL(hash: string): Promise<string>;
  }
}
