export default interface RepositoryInterface<TModel, TCreate> {
  create(data: TCreate): Promise<TModel>
  findById(id: number): Promise<TModel | null>
  findMany(skip: number, take: number, filters: Partial<TModel>): Promise<TModel[]>
  count(filters: Partial<TModel>): Promise<number>
  update(id: number, data: Partial<TModel>): Promise<TModel>
  delete(id: number): Promise<TModel>
}