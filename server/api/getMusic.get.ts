import { CatchError } from '#shared/catchError';

const validationErr = new CatchError();

function validate(value: string | undefined | string[], key: string) {
    if (value == null || Array.isArray(value)) {
        throw createError({
            status: 400,
            statusText: `The ${key} used is Wrongly formatted`,
        });
    }
    return value;
}

//  /api/query?genre=lofi&album=someAlbum&track=someTrack
export default defineEventHandler((event) => {
    const query = getQuery<{ genre: string; album: string; track: string }>(
        event,
    );

    const genre = validate(query.genre, 'genre');
    const album = validate(query.album, 'album');
    const track = validate(query.track, 'track');

    const path = `/api/play/${genre}/${album}/${track}`;
    return path;
});
