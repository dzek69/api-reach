// Conditions split unions. `All` is the whole one, without it a value typed as `A | B` would match neither `{ body: A }`
// nor `{ body: B }`
type RequireParamsIfDefined<Pr, All = Pr> = Pr extends undefined ? { params?: never } : { params: All };
type RequireBodyIfDefined<Bd, All = Bd> = Bd extends undefined ? { body?: never } : { body: All };
type RequireBodyTypeIfDefined<Bt, All = Bt> = Bt extends undefined ? { bodyType?: never } : { bodyType: All };
type RequireQueryIfDefined<Qr, All = Qr> = Qr extends undefined ? { query?: never } : { query: All };
type RequireHeadersIfDefined<Hd, All = Hd> = Hd extends undefined ? { headers?: never } : { headers: All };

type ParamsType<T> = T extends { params: infer R } ? R : undefined;
type BodyType<T> = T extends { body: infer R } ? R : undefined;
type BodyTypeType<T> = T extends { bodyType: infer R } ? R : undefined;
type QueryType<T> = T extends { query: infer R } ? R : undefined;
type HeadersType<T> = T extends { headers: infer R } ? R : undefined;

type RequestData<Pr, Bd, Bt, Qr, Hd> = RequireParamsIfDefined<Pr>
    & RequireBodyIfDefined<Bd>
    & RequireBodyTypeIfDefined<Bt>
    & RequireQueryIfDefined<Qr>
    & RequireHeadersIfDefined<Hd>;

export type {
    RequestData,
    ParamsType,
    BodyType,
    BodyTypeType,
    QueryType,
    HeadersType,
};
