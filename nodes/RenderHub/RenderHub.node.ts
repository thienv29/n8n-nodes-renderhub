import type {
	IExecuteFunctions,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IDataObject,
} from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

export class RenderHub implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'RenderHub',
		name: 'renderHub',
		icon: 'file:renderhub.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description:
			'Convert HTML, URLs, Markdown, and JSON invoices to crisp UTF-8 PDFs, cookie-banner-free screenshots, and 1200x630 OG images.',
		defaults: {
			name: 'RenderHub',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'renderHubApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'HTML or URL to PDF',
						value: 'htmlToPdf',
						description: 'Render HTML markup or a live URL into a crisp UTF-8 PDF',
						action: 'Convert HTML or URL to PDF',
					},
					{
						name: 'Markdown to PDF',
						value: 'markdownToPdf',
						description: 'Convert Markdown content into a styled report PDF',
						action: 'Convert Markdown to PDF',
					},
					{
						name: 'Invoice to PDF',
						value: 'invoicePdf',
						description: 'Generate a professional invoice PDF from structured fields and line items',
						action: 'Generate invoice PDF',
					},
					{
						name: 'Screenshot',
						value: 'screenshot',
						description: 'Capture a clean, cookie-banner-free PNG screenshot of a URL',
						action: 'Capture website screenshot',
					},
					{
						name: 'OG Image',
						value: 'ogImage',
						description: 'Generate a 1200x630 Open Graph social share PNG image',
						action: 'Generate OG image',
					},
				],
				default: 'htmlToPdf',
			},

			// ----------------------------------
			//         htmlToPdf
			// ----------------------------------
			{
				displayName: 'URL',
				name: 'url',
				type: 'string',
				default: '',
				placeholder: 'https://example.com',
				description: 'Public URL to render as PDF. Leave empty if providing raw HTML below.',
				displayOptions: {
					show: {
						operation: ['htmlToPdf'],
					},
				},
			},
			{
				displayName: 'HTML',
				name: 'html',
				type: 'string',
				typeOptions: {
					rows: 6,
				},
				default: '',
				placeholder: '<h1>Hello from RenderHub</h1>',
				description: 'Raw HTML content to render as PDF. Used when URL is empty.',
				displayOptions: {
					show: {
						operation: ['htmlToPdf'],
					},
				},
			},
			{
				displayName: 'Format',
				name: 'format',
				type: 'options',
				options: [
					{ name: 'A4', value: 'A4' },
					{ name: 'Letter', value: 'Letter' },
					{ name: 'Legal', value: 'Legal' },
					{ name: 'Tabloid', value: 'Tabloid' },
				],
				default: 'A4',
				description: 'Paper size for the generated PDF',
				displayOptions: {
					show: {
						operation: ['htmlToPdf'],
					},
				},
			},
			{
				displayName: 'Landscape',
				name: 'landscape',
				type: 'boolean',
				default: false,
				description: 'Whether to render the PDF in landscape orientation',
				displayOptions: {
					show: {
						operation: ['htmlToPdf'],
					},
				},
			},

			// ----------------------------------
			//         markdownToPdf
			// ----------------------------------
			{
				displayName: 'Markdown',
				name: 'markdown',
				type: 'string',
				typeOptions: {
					rows: 8,
				},
				default: '',
				required: true,
				placeholder: '# Quarterly Report\n\nSummary goes here...',
				description: 'Markdown content to convert into a PDF document',
				displayOptions: {
					show: {
						operation: ['markdownToPdf'],
					},
				},
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				placeholder: 'Quarterly Report',
				description: 'Optional document title shown in the PDF header/metadata',
				displayOptions: {
					show: {
						operation: ['markdownToPdf'],
					},
				},
			},
			{
				displayName: 'Theme',
				name: 'theme',
				type: 'options',
				options: [
					{ name: 'Executive', value: 'executive' },
					{ name: 'GitHub', value: 'github' },
					{ name: 'Minimal', value: 'minimal' },
				],
				default: 'executive',
				description: 'Visual theme for the rendered Markdown PDF',
				displayOptions: {
					show: {
						operation: ['markdownToPdf'],
					},
				},
			},

			// ----------------------------------
			//         invoicePdf
			// ----------------------------------
			{
				displayName: 'Invoice Number',
				name: 'invoiceNumber',
				type: 'string',
				default: 'INV-001',
				required: true,
				description: 'Unique invoice identifier',
				displayOptions: {
					show: {
						operation: ['invoicePdf'],
					},
				},
			},
			{
				displayName: 'Currency',
				name: 'currency',
				type: 'string',
				default: 'USD',
				description: 'Three-letter ISO currency code (e.g. USD, EUR, GBP, VND)',
				displayOptions: {
					show: {
						operation: ['invoicePdf'],
					},
				},
			},
			{
				displayName: 'Tax Rate (%)',
				name: 'taxRate',
				type: 'number',
				typeOptions: {
					minValue: 0,
					maxValue: 100,
				},
				default: 0,
				description: 'Percentage tax rate applied to the subtotal',
				displayOptions: {
					show: {
						operation: ['invoicePdf'],
					},
				},
			},
			{
				displayName: 'From Name',
				name: 'fromName',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'Acme Corp',
				description: 'Sender or vendor name displayed on the invoice',
				displayOptions: {
					show: {
						operation: ['invoicePdf'],
					},
				},
			},
			{
				displayName: 'To Name',
				name: 'toName',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'Client LLC',
				description: 'Recipient or customer name displayed on the invoice',
				displayOptions: {
					show: {
						operation: ['invoicePdf'],
					},
				},
			},
			{
				displayName: 'Items (JSON)',
				name: 'itemsJson',
				type: 'json',
				default: '[{"description":"Consulting Services","quantity":1,"unitPrice":500}]',
				required: true,
				description:
					'JSON array of invoice line items (each object with description, quantity, and unitPrice)',
				displayOptions: {
					show: {
						operation: ['invoicePdf'],
					},
				},
			},
			{
				displayName: 'Notes',
				name: 'notes',
				type: 'string',
				typeOptions: {
					rows: 2,
				},
				default: '',
				description: 'Optional notes displayed at the bottom of the invoice',
				displayOptions: {
					show: {
						operation: ['invoicePdf'],
					},
				},
			},
			{
				displayName: 'Payment Instructions',
				name: 'paymentInstructions',
				type: 'string',
				typeOptions: {
					rows: 2,
				},
				default: '',
				description: 'Optional payment details or bank transfer instructions',
				displayOptions: {
					show: {
						operation: ['invoicePdf'],
					},
				},
			},

			// ----------------------------------
			//         screenshot
			// ----------------------------------
			{
				displayName: 'URL',
				name: 'screenshotUrl',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'https://example.com',
				description: 'Web page URL to capture as a PNG screenshot',
				displayOptions: {
					show: {
						operation: ['screenshot'],
					},
				},
			},
			{
				displayName: 'Width',
				name: 'width',
				type: 'number',
				typeOptions: {
					minValue: 320,
					maxValue: 1920,
				},
				default: 1280,
				description: 'Viewport width in pixels (320 to 1920)',
				displayOptions: {
					show: {
						operation: ['screenshot'],
					},
				},
			},
			{
				displayName: 'Height',
				name: 'height',
				type: 'number',
				typeOptions: {
					minValue: 240,
					maxValue: 1440,
				},
				default: 720,
				description: 'Viewport height in pixels (240 to 1440)',
				displayOptions: {
					show: {
						operation: ['screenshot'],
					},
				},
			},
			{
				displayName: 'Full Page',
				name: 'fullPage',
				type: 'boolean',
				default: false,
				description: 'Whether to capture the full scrollable page height',
				displayOptions: {
					show: {
						operation: ['screenshot'],
					},
				},
			},
			{
				displayName: 'Block Cookie Banners',
				name: 'blockBanners',
				type: 'boolean',
				default: true,
				description: 'Whether to automatically block cookie consent banners and popups',
				displayOptions: {
					show: {
						operation: ['screenshot'],
					},
				},
			},
			{
				displayName: 'Dark Mode',
				name: 'darkMode',
				type: 'boolean',
				default: false,
				description: 'Whether to emulate prefers-color-scheme: dark',
				displayOptions: {
					show: {
						operation: ['screenshot'],
					},
				},
			},

			// ----------------------------------
			//         ogImage
			// ----------------------------------
			{
				displayName: 'Title',
				name: 'ogTitle',
				type: 'string',
				default: '',
				required: true,
				placeholder: 'Introducing RenderHub',
				description: 'Primary headline rendered on the 1200x630 OG image',
				displayOptions: {
					show: {
						operation: ['ogImage'],
					},
				},
			},
			{
				displayName: 'Subtitle',
				name: 'ogSubtitle',
				type: 'string',
				default: '',
				placeholder: 'Fast PDF, screenshot & OG image API for n8n',
				description: 'Optional supporting subtitle shown below the title',
				displayOptions: {
					show: {
						operation: ['ogImage'],
					},
				},
			},
			{
				displayName: 'Badge',
				name: 'ogBadge',
				type: 'string',
				default: '',
				placeholder: 'NEW',
				description: 'Optional short badge text rendered above the headline',
				displayOptions: {
					show: {
						operation: ['ogImage'],
					},
				},
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		const credentials = await this.getCredentials('renderHubApi');
		const baseUrl = String(credentials.baseUrl || 'https://render.softwarehub.vn').trim().replace(/\/+$/, '');

		for (let i = 0; i < items.length; i++) {
			try {
				const operation = this.getNodeParameter('operation', i) as string;

				let requestOptions: IHttpRequestOptions;
				let fileName: string;
				let mimeType: string;

				if (operation === 'htmlToPdf') {
					const url = (this.getNodeParameter('url', i) as string).trim();
					const html = this.getNodeParameter('html', i) as string;
					const format = this.getNodeParameter('format', i) as string;
					const landscape = this.getNodeParameter('landscape', i) as boolean;

					if (!url && !html.trim()) {
						throw new NodeOperationError(
							this.getNode(),
							'Either URL or HTML must be provided for the HTML or URL to PDF operation.',
							{ itemIndex: i },
						);
					}

					const body: IDataObject = {
						format,
						landscape,
					};
					if (url) {
						body.url = url;
					} else {
						body.html = html;
					}

					requestOptions = {
						method: 'POST',
						url: `${baseUrl}/v1/pdf`,
						body,
						encoding: 'arraybuffer',
						returnFullResponse: false,
					};
					fileName = 'document.pdf';
					mimeType = 'application/pdf';
				} else if (operation === 'markdownToPdf') {
					const markdown = this.getNodeParameter('markdown', i) as string;
					const title = (this.getNodeParameter('title', i) as string).trim();
					const theme = this.getNodeParameter('theme', i) as string;

					const body: IDataObject = {
						markdown,
						theme,
					};
					if (title) {
						body.title = title;
					}

					requestOptions = {
						method: 'POST',
						url: `${baseUrl}/v1/markdown-pdf`,
						body,
						encoding: 'arraybuffer',
						returnFullResponse: false,
					};
					fileName = 'report.pdf';
					mimeType = 'application/pdf';
				} else if (operation === 'invoicePdf') {
					const invoiceNumber = this.getNodeParameter('invoiceNumber', i) as string;
					const currency = this.getNodeParameter('currency', i) as string;
					const taxRate = this.getNodeParameter('taxRate', i) as number;
					const fromName = this.getNodeParameter('fromName', i) as string;
					const toName = this.getNodeParameter('toName', i) as string;
					const itemsJsonRaw = this.getNodeParameter('itemsJson', i) as unknown;
					const notes = (this.getNodeParameter('notes', i) as string).trim();
					const paymentInstructions = (
						this.getNodeParameter('paymentInstructions', i) as string
					).trim();

					let parsedItems: unknown;
					if (typeof itemsJsonRaw === 'string') {
						try {
							parsedItems = JSON.parse(itemsJsonRaw);
						} catch (parseError) {
							throw new NodeOperationError(
								this.getNode(),
								`Invalid JSON in Items (JSON): ${(parseError as Error).message}`,
								{ itemIndex: i },
							);
						}
					} else {
						parsedItems = itemsJsonRaw;
					}

					if (!Array.isArray(parsedItems)) {
						throw new NodeOperationError(
							this.getNode(),
							'Items (JSON) must be a JSON array of invoice line items.',
							{ itemIndex: i },
						);
					}

					const body: IDataObject = {
						invoiceNumber,
						currency,
						taxRatePercent: taxRate,
						from: { name: fromName },
						to: { name: toName },
						items: parsedItems as IDataObject[],
					};
					if (notes) {
						body.notes = notes;
					}
					if (paymentInstructions) {
						body.paymentInstructions = paymentInstructions;
					}

					requestOptions = {
						method: 'POST',
						url: `${baseUrl}/v1/invoice`,
						body,
						encoding: 'arraybuffer',
						returnFullResponse: false,
					};
					fileName = 'invoice.pdf';
					mimeType = 'application/pdf';
				} else if (operation === 'screenshot') {
					const url = this.getNodeParameter('screenshotUrl', i) as string;
					const width = this.getNodeParameter('width', i) as number;
					const height = this.getNodeParameter('height', i) as number;
					const fullPage = this.getNodeParameter('fullPage', i) as boolean;
					const blockBanners = this.getNodeParameter('blockBanners', i) as boolean;
					const darkMode = this.getNodeParameter('darkMode', i) as boolean;

					if (width < 320 || width > 1920) {
						throw new NodeOperationError(
							this.getNode(),
							`Viewport width must be between 320 and 1920 pixels (got ${width}).`,
							{ itemIndex: i },
						);
					}
					if (height < 240 || height > 1440) {
						throw new NodeOperationError(
							this.getNode(),
							`Viewport height must be between 240 and 1440 pixels (got ${height}).`,
							{ itemIndex: i },
						);
					}

					const body: IDataObject = {
						url,
						width,
						height,
						fullPage,
						blockBanners,
						darkMode,
					};

					requestOptions = {
						method: 'POST',
						url: `${baseUrl}/v1/screenshot`,
						body,
						encoding: 'arraybuffer',
						returnFullResponse: false,
					};
					fileName = 'screenshot.png';
					mimeType = 'image/png';
				} else if (operation === 'ogImage') {
					const title = this.getNodeParameter('ogTitle', i) as string;
					const subtitle = (this.getNodeParameter('ogSubtitle', i) as string).trim();
					const badge = (this.getNodeParameter('ogBadge', i) as string).trim();

					const qs: IDataObject = { title };
					if (subtitle) {
						qs.subtitle = subtitle;
					}
					if (badge) {
						qs.badge = badge;
					}

					requestOptions = {
						method: 'GET',
						url: `${baseUrl}/v1/og`,
						qs,
						encoding: 'arraybuffer',
						returnFullResponse: false,
					};
					fileName = 'og-image.png';
					mimeType = 'image/png';
				} else {
					throw new NodeOperationError(
						this.getNode(),
						`Unsupported operation: "${operation}"`,
						{ itemIndex: i },
					);
				}

				const responseData = (await this.helpers.httpRequestWithAuthentication.call(
					this,
					'renderHubApi',
					requestOptions,
				)) as ArrayBuffer | Buffer;

				const buffer = Buffer.isBuffer(responseData)
					? responseData
					: Buffer.from(responseData);

				const binaryData = await this.helpers.prepareBinaryData(buffer, fileName, mimeType);

				returnData.push({
					json: {
						operation,
						fileName,
						mimeType,
						sizeBytes: buffer.length,
					},
					binary: {
						data: binaryData,
					},
					pairedItem: { item: i },
				});
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: (error as Error).message,
						},
						pairedItem: { item: i },
					});
					continue;
				}
				if (error instanceof NodeOperationError) {
					throw error;
				}
				throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
			}
		}

		return [returnData];
	}
}
