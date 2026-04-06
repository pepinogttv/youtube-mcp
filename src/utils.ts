import { TranscriptSegment, toPlainText, toSRT, toVTT } from "youtube-transcript-plus";

export type TranscriptFormat = "text" | "srt" | "vtt" | "segments";

export function formatTranscript(
  segments: TranscriptSegment[],
  format: TranscriptFormat
): string {
  switch (format) {
    case "srt":
      return toSRT(segments);
    case "vtt":
      return toVTT(segments);
    case "segments":
      return JSON.stringify(segments, null, 2);
    case "text":
    default:
      return toPlainText(segments, " ");
  }
}
