export type PaginatedResult<T> = {
    page: number;
    limit: number;
    total: number;
    data: T[];
};

export default interface ServiceInterface<T, TCreateInput, TReadDto, TUpdateInput> {
    create(objectDto: TCreateInput): Promise<TReadDto>;
    findById(id: number): Promise<TReadDto>;
    findMany(page: number, limit: number, filters: Partial<T>): Promise<PaginatedResult<TReadDto>>;
    update(id: number, objectDto: Partial<TUpdateInput>): Promise<TReadDto>;
    delete(id: number): Promise<TReadDto>;
}