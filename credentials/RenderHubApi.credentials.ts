import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class RenderHubApi implements ICredentialType {
	name = 'renderHubApi';

	displayName = 'RenderHub API';

	documentationUrl = 'https://render.softwarehub.vn/docs';

	properties: INodeProperties[] = [
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://render.softwarehub.vn',
			placeholder: 'https://render.softwarehub.vn',
			description:
				'Base URL of your RenderHub API instance. Keep the default for RenderHub Cloud, or change it to your private URL if running the $149 Self-Hosted Docker edition.',
			required: true,
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			placeholder: 'rh_live_...',
			description: 'Your RenderHub API key sent via the X-API-Key header.',
			required: true,
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-Key': '={{$credentials.apiKey.trim()}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl.trim().replace(/\\/+$/, "")}}',
			url: '/v1/account',
			method: 'GET',
		},
	};
}
