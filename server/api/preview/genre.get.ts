import { readMusicFolder } from '#server/utils/readMusicFolder';

export default defineEventHandler(async (event) => {
    const [genreError, possibleGenres] = await readMusicFolder('');
    if (genreError) {
        let message: string = '';
        if (genreError.type != 'NO_RESULT') {
            message = genreError.message;
        } else {
            message = 'Could not retrieve infos about the genre';
        }
        throw createError({
            status: 400,
            statusMessage: genreError.type,
            message: message,
        });
    }
    return possibleGenres;
});
