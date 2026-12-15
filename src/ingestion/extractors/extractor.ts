export interface Extractor<T> {
  extract(endpointUrl: string): Promise<T[]>;
}
