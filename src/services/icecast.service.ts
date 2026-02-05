import axios from 'axios';
import { config } from '../config/env';

export interface IcecastMetadata {
    artist: string;
    title: string;
    album?: string;
    listeners: number;
    bitrate: number;
    format: string;
}

export interface StreamStatus {
    isOnline: boolean;
    listeners: number;
    bitrate?: number;
    serverStart?: Date;
}

export class IcecastService {
    private baseUrl: string;
    private adminUser: string;
    private adminPassword: string;
    private mountPoint: string;
    private useDummy: boolean;

    constructor() {
        this.baseUrl = config.icecast.url;
        this.adminUser = config.icecast.adminUser;
        this.adminPassword = config.icecast.adminPassword;
        this.mountPoint = config.icecast.mountPoint;
        this.useDummy = config.useDummyData;
    }

    /**
     * Get current metadata from Icecast server
     */
    async getCurrentMetadata(): Promise<IcecastMetadata> {
        if (this.useDummy) {
            return this.getDummyMetadata();
        }

        try {
            const response = await axios.get(`${this.baseUrl}/status-json.xsl`, {
                timeout: 5000,
            });

            const source = response.data.icestats?.source;

            if (!source) {
                if (this.useDummy) return this.getDummyMetadata();
                throw new Error('No active stream source');
            }

            // Handle both single source and array of sources
            const streamSource = Array.isArray(source)
                ? source.find((s: any) => s.listenurl?.includes(this.mountPoint)) || source[0]
                : source;

            const metadata = this.parseMetadata(streamSource.title || 'Unknown - Unknown');

            return {
                artist: metadata.artist,
                title: metadata.title,
                album: streamSource.album || undefined,
                listeners: streamSource.listeners || 0,
                bitrate: streamSource.bitrate || 128,
                format: streamSource.server_type || 'audio/mpeg',
            };
        } catch (error) {
            if (this.useDummy) {
                return this.getDummyMetadata();
            }
            if (axios.isAxiosError(error)) {
                throw new Error(`Failed to fetch Icecast metadata: ${error.message}`);
            }
            throw error;
        }
    }

    /**
     * Check if the stream is currently online
     */
    async getStreamStatus(): Promise<StreamStatus> {
        if (this.useDummy) {
            return {
                isOnline: true,
                listeners: 42,
                bitrate: 128,
                serverStart: new Date(),
            };
        }

        try {
            const response = await axios.get(`${this.baseUrl}/status-json.xsl`, {
                timeout: 5000,
            });

            const source = response.data.icestats?.source;
            const isOnline = !!source;

            if (!isOnline) {
                return {
                    isOnline: false,
                    listeners: 0,
                };
            }

            const streamSource = Array.isArray(source)
                ? source.find((s: any) => s.listenurl?.includes(this.mountPoint)) || source[0]
                : source;

            return {
                isOnline: true,
                listeners: streamSource.listeners || 0,
                bitrate: streamSource.bitrate,
                serverStart: streamSource.server_start ? new Date(streamSource.server_start) : undefined,
            };
        } catch (error) {
            return {
                isOnline: this.useDummy,
                listeners: this.useDummy ? 42 : 0,
            };
        }
    }

    /**
     * Get dummy metadata for simulation
     */
    private getDummyMetadata(): IcecastMetadata {
        return {
            artist: 'Rodja FM',
            title: 'Menebar Cahaya Sunnah',
            album: 'Radio Studio Live',
            listeners: 125,
            bitrate: 128,
            format: 'audio/mpeg',
        };
    }

    /**
     * Parse metadata string in "Artist - Title" format
     */
    private parseMetadata(rawTitle: string): { artist: string; title: string } {
        const parts = rawTitle.split(' - ');

        if (parts.length >= 2) {
            return {
                artist: parts[0].trim(),
                title: parts.slice(1).join(' - ').trim(),
            };
        }

        return {
            artist: 'Unknown Artist',
            title: rawTitle.trim() || 'Unknown Title',
        };
    }

    /**
     * Get stream URL for clients
     */
    getStreamUrl(): string {
        return `${this.baseUrl}${this.mountPoint}`;
    }
}

export const icecastService = new IcecastService();
