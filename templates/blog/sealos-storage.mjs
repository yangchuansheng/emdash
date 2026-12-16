import { createStorage as createLocalStorage } from "emdash/storage/local";
import { createStorage as createS3Storage } from "emdash/storage/s3";

export function createStorage(config) {
	if (process.env.EMDASH_STORAGE_BACKEND === "s3") {
		return createS3Storage({});
	}

	return createLocalStorage(config.local);
}
