export function getReviewSpamSignals(
    honeypotSignals: string[],
    independentSpamSignals: string[]
) {
    return independentSpamSignals.length > 0
        ? [...honeypotSignals, ...independentSpamSignals]
        : [];
}
