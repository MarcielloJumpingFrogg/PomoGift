import { readMusicFolder } from '#server/utils/readMusicFolder';
import { createErrorReport } from 'nuxt/internal/dev-error';
import { CatchError } from '~~/shared/catchError';

const apiError = new CatchError();

async function getPossibleGenres(query: { genre: string }) {
    if (query.genre == undefined) {
        return apiError.err({
            type: 'NULL_QUERY',
            message: 'Null or Invalid album argument used',
        });
    }
    try {
        const [genreError, possibleGenres] =
            await $fetch('/api/preview/genre');
        if (genreError) {
            return apiError.err(genreError);
        }
        if (possibleGenres.length == 0 || possibleGenres == null) {
            return apiError.err({
                type: 'NO_ALBUM',
                message: 'No album could be recovered',
            });
        }

        if (!possibleGenres.includes(query.genre)) {
            return apiError.err({
                type: 'ALBUM_NOT_IN_LIST',
                message: 'Could not find the given album inside the list',
                statusMessage: `genres: ${possibleGenres}`,
            });
        }
        return apiError.ok(possibleGenres);
    } catch (e: unknown) {
        if (e instanceof Error) {
            return apiError.err({
                type: 'API_ERROR',
                message: 'Could not retrieve the possibleGenres',
                reason: e,
            });
        }
        return apiError.err({ type: 'UNKNOWN', cause: `${e}` });
    }
}

// /api/preview/album?genre=lofi
export default defineEventHandler(async (event) => {
    const query = getQuery<{ genre: string }>(event);

    const [errorGenre, possibleGenres] = await getPossibleGenres(query);

    if (errorGenre) {
        const errorType = errorGenre.type;
        switch (errorType) {
            case 'NO_ALBUM':
                throw createError({
                    status: 404,
                    message: errorGenre.message,
                });
            case 'API_ERROR':
                throw createError({
                    status: 500,
                    message: errorGenre.message,
                });
            case 'UNKNOWN':
                throw createError({
                    status: 500,
                    message: 'Unexpected error, please try again',
                    cause: errorGenre.cause,
                });
            case 'NULL_QUERY':
                throw createError({
                    status: 400,
                    message: errorGenre.message,
                    statusMessage: errorGenre.type,
                });
            case 'ALBUM_NOT_IN_LIST':
                throw createError({
                    status: 404,
                    message: errorGenre.message,
                });
            default:
                throw createError({
                    status: 400,
                    message: 'Unexpect Error',
                    cause: `${errorType satisfies never}`,
                });
        }
    }

    const [errorFolder, result] = await readMusicFolder(query.genre);
    if (errorFolder) {
        const errorType = errorFolder.type;
        switch (errorType) {
            case 'NO_RESULT':
                throw createError({
                    status: 404,
                    message: 'NO_RESULT',
                });
            case 'ERROR_READING_FOLDER':
                throw createError({
                    status: 500,
                    message: errorFolder.message,
                    statusMessage: errorFolder.type,
                });
            case 'UNKNOWN_ERROR':
                throw createError({
                    status: 400,
                    message: errorFolder.message,
                    cause: errorFolder.cause,
                });
            default:
                throw createError({
                    status: 418,
                    message: 'Unexpected error',
                    cause: `${errorType satisfies never}`,
                });
        }
    }
    return result;
});
