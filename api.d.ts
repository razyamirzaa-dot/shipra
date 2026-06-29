import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { Booking, BookingInput, Bus, CouponResult, CouponValidation, HealthStatus, Offer, Operator, Review, Route, RouteStats, SearchBusesParams, SeatLayout, SpecialRoute, StatsOverview } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListRoutesUrl: () => string;
/**
 * @summary List all bus routes
 */
export declare const listRoutes: (options?: RequestInit) => Promise<Route[]>;
export declare const getListRoutesQueryKey: () => readonly ["/api/routes"];
export declare const getListRoutesQueryOptions: <TData = Awaited<ReturnType<typeof listRoutes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listRoutes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listRoutes>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListRoutesQueryResult = NonNullable<Awaited<ReturnType<typeof listRoutes>>>;
export type ListRoutesQueryError = ErrorType<unknown>;
/**
 * @summary List all bus routes
 */
export declare function useListRoutes<TData = Awaited<ReturnType<typeof listRoutes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listRoutes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListPopularRoutesUrl: () => string;
/**
 * @summary List popular routes
 */
export declare const listPopularRoutes: (options?: RequestInit) => Promise<Route[]>;
export declare const getListPopularRoutesQueryKey: () => readonly ["/api/routes/popular"];
export declare const getListPopularRoutesQueryOptions: <TData = Awaited<ReturnType<typeof listPopularRoutes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPopularRoutes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPopularRoutes>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPopularRoutesQueryResult = NonNullable<Awaited<ReturnType<typeof listPopularRoutes>>>;
export type ListPopularRoutesQueryError = ErrorType<unknown>;
/**
 * @summary List popular routes
 */
export declare function useListPopularRoutes<TData = Awaited<ReturnType<typeof listPopularRoutes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPopularRoutes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListSpecialRoutesUrl: () => string;
/**
 * @summary Special routes with stops
 */
export declare const listSpecialRoutes: (options?: RequestInit) => Promise<SpecialRoute[]>;
export declare const getListSpecialRoutesQueryKey: () => readonly ["/api/routes/special"];
export declare const getListSpecialRoutesQueryOptions: <TData = Awaited<ReturnType<typeof listSpecialRoutes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSpecialRoutes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSpecialRoutes>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSpecialRoutesQueryResult = NonNullable<Awaited<ReturnType<typeof listSpecialRoutes>>>;
export type ListSpecialRoutesQueryError = ErrorType<unknown>;
/**
 * @summary Special routes with stops
 */
export declare function useListSpecialRoutes<TData = Awaited<ReturnType<typeof listSpecialRoutes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSpecialRoutes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSearchBusesUrl: (params?: SearchBusesParams) => string;
/**
 * @summary Search available buses
 */
export declare const searchBuses: (params?: SearchBusesParams, options?: RequestInit) => Promise<Bus[]>;
export declare const getSearchBusesQueryKey: (params?: SearchBusesParams) => readonly ["/api/buses/search", ...SearchBusesParams[]];
export declare const getSearchBusesQueryOptions: <TData = Awaited<ReturnType<typeof searchBuses>>, TError = ErrorType<unknown>>(params?: SearchBusesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof searchBuses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof searchBuses>>, TError, TData> & {
    queryKey: QueryKey;
};
export type SearchBusesQueryResult = NonNullable<Awaited<ReturnType<typeof searchBuses>>>;
export type SearchBusesQueryError = ErrorType<unknown>;
/**
 * @summary Search available buses
 */
export declare function useSearchBuses<TData = Awaited<ReturnType<typeof searchBuses>>, TError = ErrorType<unknown>>(params?: SearchBusesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof searchBuses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetBusUrl: (id: number) => string;
/**
 * @summary Get bus details
 */
export declare const getBus: (id: number, options?: RequestInit) => Promise<Bus>;
export declare const getGetBusQueryKey: (id: number) => readonly [`/api/buses/${number}`];
export declare const getGetBusQueryOptions: <TData = Awaited<ReturnType<typeof getBus>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getBus>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetBusQueryResult = NonNullable<Awaited<ReturnType<typeof getBus>>>;
export type GetBusQueryError = ErrorType<unknown>;
/**
 * @summary Get bus details
 */
export declare function useGetBus<TData = Awaited<ReturnType<typeof getBus>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBus>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetBusSeatsUrl: (id: number) => string;
/**
 * @summary Get seat layout for a bus
 */
export declare const getBusSeats: (id: number, options?: RequestInit) => Promise<SeatLayout>;
export declare const getGetBusSeatsQueryKey: (id: number) => readonly [`/api/buses/${number}/seats`];
export declare const getGetBusSeatsQueryOptions: <TData = Awaited<ReturnType<typeof getBusSeats>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBusSeats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getBusSeats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetBusSeatsQueryResult = NonNullable<Awaited<ReturnType<typeof getBusSeats>>>;
export type GetBusSeatsQueryError = ErrorType<unknown>;
/**
 * @summary Get seat layout for a bus
 */
export declare function useGetBusSeats<TData = Awaited<ReturnType<typeof getBusSeats>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBusSeats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListOperatorsUrl: () => string;
/**
 * @summary List all bus operators
 */
export declare const listOperators: (options?: RequestInit) => Promise<Operator[]>;
export declare const getListOperatorsQueryKey: () => readonly ["/api/operators"];
export declare const getListOperatorsQueryOptions: <TData = Awaited<ReturnType<typeof listOperators>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listOperators>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listOperators>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListOperatorsQueryResult = NonNullable<Awaited<ReturnType<typeof listOperators>>>;
export type ListOperatorsQueryError = ErrorType<unknown>;
/**
 * @summary List all bus operators
 */
export declare function useListOperators<TData = Awaited<ReturnType<typeof listOperators>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listOperators>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListBookingsUrl: () => string;
/**
 * @summary List bookings
 */
export declare const listBookings: (options?: RequestInit) => Promise<Booking[]>;
export declare const getListBookingsQueryKey: () => readonly ["/api/bookings"];
export declare const getListBookingsQueryOptions: <TData = Awaited<ReturnType<typeof listBookings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBookings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listBookings>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListBookingsQueryResult = NonNullable<Awaited<ReturnType<typeof listBookings>>>;
export type ListBookingsQueryError = ErrorType<unknown>;
/**
 * @summary List bookings
 */
export declare function useListBookings<TData = Awaited<ReturnType<typeof listBookings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBookings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateBookingUrl: () => string;
/**
 * @summary Create a new booking
 */
export declare const createBooking: (bookingInput: BookingInput, options?: RequestInit) => Promise<Booking>;
export declare const getCreateBookingMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBooking>>, TError, {
        data: BodyType<BookingInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createBooking>>, TError, {
    data: BodyType<BookingInput>;
}, TContext>;
export type CreateBookingMutationResult = NonNullable<Awaited<ReturnType<typeof createBooking>>>;
export type CreateBookingMutationBody = BodyType<BookingInput>;
export type CreateBookingMutationError = ErrorType<unknown>;
/**
* @summary Create a new booking
*/
export declare const useCreateBooking: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createBooking>>, TError, {
        data: BodyType<BookingInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createBooking>>, TError, {
    data: BodyType<BookingInput>;
}, TContext>;
export declare const getGetBookingUrl: (id: number) => string;
/**
 * @summary Get booking details
 */
export declare const getBooking: (id: number, options?: RequestInit) => Promise<Booking>;
export declare const getGetBookingQueryKey: (id: number) => readonly [`/api/bookings/${number}`];
export declare const getGetBookingQueryOptions: <TData = Awaited<ReturnType<typeof getBooking>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBooking>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getBooking>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetBookingQueryResult = NonNullable<Awaited<ReturnType<typeof getBooking>>>;
export type GetBookingQueryError = ErrorType<unknown>;
/**
 * @summary Get booking details
 */
export declare function useGetBooking<TData = Awaited<ReturnType<typeof getBooking>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getBooking>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCancelBookingUrl: (id: number) => string;
/**
 * @summary Cancel a booking
 */
export declare const cancelBooking: (id: number, options?: RequestInit) => Promise<Booking>;
export declare const getCancelBookingMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof cancelBooking>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof cancelBooking>>, TError, {
    id: number;
}, TContext>;
export type CancelBookingMutationResult = NonNullable<Awaited<ReturnType<typeof cancelBooking>>>;
export type CancelBookingMutationError = ErrorType<unknown>;
/**
* @summary Cancel a booking
*/
export declare const useCancelBooking: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof cancelBooking>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof cancelBooking>>, TError, {
    id: number;
}, TContext>;
export declare const getListOffersUrl: () => string;
/**
 * @summary List active offers
 */
export declare const listOffers: (options?: RequestInit) => Promise<Offer[]>;
export declare const getListOffersQueryKey: () => readonly ["/api/offers"];
export declare const getListOffersQueryOptions: <TData = Awaited<ReturnType<typeof listOffers>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listOffers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listOffers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListOffersQueryResult = NonNullable<Awaited<ReturnType<typeof listOffers>>>;
export type ListOffersQueryError = ErrorType<unknown>;
/**
 * @summary List active offers
 */
export declare function useListOffers<TData = Awaited<ReturnType<typeof listOffers>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listOffers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getValidateCouponUrl: () => string;
/**
 * @summary Validate a coupon code
 */
export declare const validateCoupon: (couponValidation: CouponValidation, options?: RequestInit) => Promise<CouponResult>;
export declare const getValidateCouponMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof validateCoupon>>, TError, {
        data: BodyType<CouponValidation>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof validateCoupon>>, TError, {
    data: BodyType<CouponValidation>;
}, TContext>;
export type ValidateCouponMutationResult = NonNullable<Awaited<ReturnType<typeof validateCoupon>>>;
export type ValidateCouponMutationBody = BodyType<CouponValidation>;
export type ValidateCouponMutationError = ErrorType<unknown>;
/**
* @summary Validate a coupon code
*/
export declare const useValidateCoupon: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof validateCoupon>>, TError, {
        data: BodyType<CouponValidation>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof validateCoupon>>, TError, {
    data: BodyType<CouponValidation>;
}, TContext>;
export declare const getListReviewsUrl: () => string;
/**
 * @summary List customer reviews
 */
export declare const listReviews: (options?: RequestInit) => Promise<Review[]>;
export declare const getListReviewsQueryKey: () => readonly ["/api/reviews"];
export declare const getListReviewsQueryOptions: <TData = Awaited<ReturnType<typeof listReviews>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listReviews>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListReviewsQueryResult = NonNullable<Awaited<ReturnType<typeof listReviews>>>;
export type ListReviewsQueryError = ErrorType<unknown>;
/**
 * @summary List customer reviews
 */
export declare function useListReviews<TData = Awaited<ReturnType<typeof listReviews>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetStatsOverviewUrl: () => string;
/**
 * @summary Get dashboard overview statistics
 */
export declare const getStatsOverview: (options?: RequestInit) => Promise<StatsOverview>;
export declare const getGetStatsOverviewQueryKey: () => readonly ["/api/stats/overview"];
export declare const getGetStatsOverviewQueryOptions: <TData = Awaited<ReturnType<typeof getStatsOverview>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStatsOverview>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getStatsOverview>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetStatsOverviewQueryResult = NonNullable<Awaited<ReturnType<typeof getStatsOverview>>>;
export type GetStatsOverviewQueryError = ErrorType<unknown>;
/**
 * @summary Get dashboard overview statistics
 */
export declare function useGetStatsOverview<TData = Awaited<ReturnType<typeof getStatsOverview>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStatsOverview>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetTopRoutesUrl: () => string;
/**
 * @summary Get top routes by booking count
 */
export declare const getTopRoutes: (options?: RequestInit) => Promise<RouteStats[]>;
export declare const getGetTopRoutesQueryKey: () => readonly ["/api/stats/top-routes"];
export declare const getGetTopRoutesQueryOptions: <TData = Awaited<ReturnType<typeof getTopRoutes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTopRoutes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getTopRoutes>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetTopRoutesQueryResult = NonNullable<Awaited<ReturnType<typeof getTopRoutes>>>;
export type GetTopRoutesQueryError = ErrorType<unknown>;
/**
 * @summary Get top routes by booking count
 */
export declare function useGetTopRoutes<TData = Awaited<ReturnType<typeof getTopRoutes>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTopRoutes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map