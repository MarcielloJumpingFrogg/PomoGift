type Success<T> = [null, T];
type Failure<E extends { type: string, reason?: Error, message?: string }> = [E, null];

type Result<T, E extends { type: string, reason?: Error, message?: string  }> = Success<T> | Failure<E>;

export class CatchError {
    ok<S>(data: S): Result<S, never> {
        return [null, data];
    }

    err<const R extends string, E extends { type: R, reason?: Error, message?: string }>(
        error: E,
    ): Result<never, E> {
        return [error, null];
    }
}

// class _userError extends CatchError {
//     authenticationError() {
//         return this.err({ reason: 'not authenticated' });
//     }
//
//     connectionError() {
//         return this.err({ reason: 'connection error' });
//     }
// }
//
// const _userErrorAuth = new _userError();
//
// async function some() {
//     if (Math.random() < 0.2) {
//         return _userErrorAuth.connectionError();
//     }
//     if (Math.random() > 0.5) {
//         return _userErrorAuth.authenticationError();
//     }
//     return _userErrorAuth.ok('hey');
// }
//
// async function _doSomething() {
//     const [error, done] = await some();
//
//     if (error) {
//         const cause = error.reason;
//         switch (cause) {
//             case 'connection error':
//                 return 'connection err';
//             case 'not authenticated':
//                 return 'not auth';
//             default:
//                 return `Unhandled case: ${cause satisfies never}`;
//         }
//     }
//     return done;
// }
//
// const _errorHandler = new CatchError();
//
// async function mathTest() {
//     if (Math.random() < 0.2) {
//         return _errorHandler.err({ reason: 'too small' });
//     }
//     if (Math.random() == 0.5) {
//         return _errorHandler.err({ reason: 'dont like, too even' });
//     }
//     if (Math.random() > 0.8) {
//         return _errorHandler.err({ reason: 'too big' });
//     }
//     return _errorHandler.ok('its okay');
// }
//
// async function _someTest() {
//     const [mathError, mathResult] = await mathTest();
//     if (mathError) {
//         const reason = mathError.reason;
//         switch (reason) {
//             case 'too small':
//                 return 'its too small';
//             case 'dont like, too even':
//                 return 'middle';
//             case 'too big':
//                 return 'its too big';
//             default:
//                 return `unexpected ${reason satisfies never}`;
//         }
//     }
//
//     return mathResult;
// }
