import { readMusicFolder } from '#server/utils/readMusicFolder';
import { CatchError } from '~~/shared/catchError';

const apiError = new CatchError();
export default defineEventHandler(async (event) => {
    const [genreError, possibleGenres] = await readMusicFolder('');
    if (genreError) {
        return apiError.err(genreError);
    }
    return apiError.ok(possibleGenres);
});
