import type { ICredentialDataDecryptedObject } from 'n8n-workflow';
import { AuthenticationToken, type ClientConfig } from 'pulsar-client';

export function clientConfig(credentials: ICredentialDataDecryptedObject): ClientConfig {
    const config: ClientConfig = { serviceUrl: credentials.serviceUrl as string };
    if (credentials.token) {
        config.authentication = new AuthenticationToken({ token: credentials.token as string });
    }
    return config;
}
