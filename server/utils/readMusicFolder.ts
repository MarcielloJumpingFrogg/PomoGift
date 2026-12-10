import fs from 'fs';
import { CatchError } from '~~/shared/catchError';
const startingDirectory = './ignoreGit/';

const eMusicFolder = new CatchError();

export async function readMusicFolder(currentPath: fs.PathLike) {
    try {
        const fsResult = fs.readdirSync(startingDirectory + currentPath);

        if (fsResult == null) {
            return eMusicFolder.err({
                type: 'NO_RESULT',
            });
        }

        return eMusicFolder.ok(fsResult);
    } catch (e: unknown) {
        if (e instanceof Error) {
            return eMusicFolder.err({
                type: 'ERROR_READING_FOLDER',
                message: 'Could not read the folder',
                reason: e,
            });
        }
        return eMusicFolder.err({
            type: 'UNKNOWN_ERROR',
            message: 'unknown error reading the folder',
            cause: e,
        });
    }
}
