import { createStorage as createLocalStorage } from "emdash/storage/local";
import { createStorage as createS3Storage } from "emdash/storage/s3";

export function createStorage(config) {
	if (process.env.EMDASH_STORAGE_BACKEND === "s3") {
		const storage = createS3Storage({});
		return {
			upload: storage.upload.bind(storage),
			download: storage.download.bind(storage),
			...(storage.copy ? { copy: storage.copy.bind(storage) } : {}),
			delete: storage.delete.bind(storage),
			exists: storage.exists.bind(storage),
			list: storage.list.bind(storage),
			async getSignedUploadUrl() {
				const error = new Error("Direct browser uploads are disabled for this S3 endpoint");
				error.code = "NOT_SUPPORTED";
				throw error;
			},
			getPublicUrl: storage.getPublicUrl.bind(storage),
			...(storage.getClientUploadOrigin
				? { getClientUploadOrigin: storage.getClientUploadOrigin.bind(storage) }
				: {}),
		};
	}

	return createLocalStorage(config.local);
}
