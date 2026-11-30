/**
 * Environment configuration utilities
 */

// Fallback to the new backend URL if environment variables are not set
const DEFAULT_BASE_URL = 'https://sagmetic.tech/2023/laravel/kempsey/public';

// Normalize by removing any trailing slashes
const rawBaseUrl = process.env.REACT_APP_BASE_URL || DEFAULT_BASE_URL;
export const BASE_URL = rawBaseUrl.replace(/\/+$/, '');

const rawApiUrl = process.env.REACT_APP_API_URL || `${BASE_URL}/api`;
export const API_BASE_URL = rawApiUrl.replace(/\/+$/, '');

/**
 * Resolves static or uploaded asset URLs (e.g., images, banners, uploads)
 * @param {string} path - Relative path or full URL
 * @returns {string} - Full absolute URL
 */
export const getAssetUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http://') || path.startsWith('https://')) {
        // If an old sagmetic.site URL is passed, migrate it to the current base URL
        return path.replace('https://sagmetic.site/2023/laravel/kempsey/public', BASE_URL);
    }
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${BASE_URL}/${cleanPath}`;
};
