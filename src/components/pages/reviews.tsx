'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from '@/lib/router';
import { goToGetStartedPricing } from '@/lib/pricing-navigation';
import { useLanguage } from '@/lib/i18n/context';
import { fetchPublicReviews } from '@/lib/reviews-api';
import { getReviewSource } from '@/lib/review-source';
import { TRUSTPILOT_SNAPSHOT } from '@/lib/trustpilot';
import type { Review } from '@/lib/types/review';
import { ReviewCard } from '@/components/reviews/review-card';
import { TrustpilotWidget } from '@/components/trustpilot/trustpilot-widget';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Star,
  ArrowRight,
  Trophy,
  Quote,
  Search,
  X,
} from 'lucide-react';
import { AnimatedSection } from '@/components/animated-section';

type StarFilter = 'all' | '5' | '4' | '3';
type SortOption = 'recent' | 'highest' | 'lowest';

export default function Reviews({ initialReviews = [] }: { initialReviews?: Review[] }) {
  const { navigate, currentPath } = useRouter();
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [loading, setLoading] = useState(initialReviews.length === 0);
  const [starFilter, setStarFilter] = useState<StarFilter>('all');
  const [sortOption, setSortOption] = useState<SortOption>('recent');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialReviews.length > 0) return;
    const loadReviews = async () => {
      try {
        setLoading(true);
        const data = await fetchPublicReviews();
        setReviews(data);
      } catch (error) {
        console.error('Error fetching reviews:', error);
      } finally {
        setLoading(false);
      }
    };
    loadReviews();
  }, [initialReviews.length]);

  const sources = useMemo(() => {
    const counts = new Map<string, number>();
    for (const review of reviews) {
      const source = getReviewSource(review.link);
      if (source) counts.set(source, (counts.get(source) ?? 0) + 1);
    }
    return [...counts].sort((a, b) => b[1] - a[1]);
  }, [reviews]);

  // Filter and sort reviews
  const filteredReviews = useMemo(() => {
    let result = [...reviews];

    // Star filter
    if (starFilter !== 'all') {
      const filterRating = parseInt(starFilter, 10);
      result = result.filter((r) => r.rating === filterRating);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (r) =>
          r.author.toLowerCase().includes(query) ||
          (r.appName && r.appName.toLowerCase().includes(query))
      );
    }

    // Sort
    switch (sortOption) {
      case 'highest':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'lowest':
        result.sort((a, b) => a.rating - b.rating);
        break;
      case 'recent':
      default:
        result.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }

    return result;
  }, [reviews, starFilter, sortOption, searchQuery]);

  const hasActiveFilters = starFilter !== 'all' || searchQuery.trim() !== '';

  const clearFilters = () => {
    setStarFilter('all');
    setSearchQuery('');
  };

  const starFilterOptions: { value: StarFilter; labelKey: string }[] = [
    { value: 'all', labelKey: 'reviews.filterAll' },
    { value: '5', labelKey: 'reviews.filter5Stars' },
    { value: '4', labelKey: 'reviews.filter4Stars' },
    { value: '3', labelKey: 'reviews.filter3Stars' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-cyan-500/10" />
        <div className="absolute inset-0 hero-grid-pattern opacity-20" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 text-center">
          <AnimatedSection>
            <Badge
              variant="outline"
              className="mb-6 border-blue-400/30 text-blue-400 bg-blue-400/10 px-4 py-1.5 text-sm"
            >
              <Trophy className="h-4 w-4 mr-1" />
              {t('reviews.trustedByDevelopers')}
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {t('proof.reviewsTitle')}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              {t('proof.reviewsSubtitle')}
            </p>
            <div className="mx-auto mt-8 flex max-w-md justify-center">
              <TrustpilotWidget className="w-full" align="center" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Where the reviews come from */}
      {sources.length > 0 ? (
        <section className="border-y border-border bg-muted/40">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
            <dl className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-sm text-muted-foreground">Trustpilot</dt>
                <dd className="mt-1 text-3xl font-bold text-foreground">{TRUSTPILOT_SNAPSHOT.rating}/5</dd>
              </div>
              {sources.map(([source, count]) => (
                <div key={source}>
                  <dt className="text-sm text-muted-foreground">{t('proof.source').replace('{source}', source)}</dt>
                  <dd className="mt-1 text-3xl font-bold text-foreground">{count}</dd>
                </div>
              ))}
            </dl>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">{t('proof.selected')}</p>
          </div>
        </section>
      ) : null}

      {/* Filters & Reviews */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        {/* Filter Bar */}
        <AnimatedSection>
          <div className="flex flex-col gap-4 mb-8">
            {/* Search + Sort row */}
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              {/* Search Input */}
              <div className="relative flex-1 w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t('reviews.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-9"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Sort Select */}
              <Select
                value={sortOption}
                onValueChange={(value) => setSortOption(value as SortOption)}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">{t('reviews.sortMostRecent')}</SelectItem>
                  <SelectItem value="highest">{t('reviews.sortHighestRated')}</SelectItem>
                  <SelectItem value="lowest">{t('reviews.sortLowestRated')}</SelectItem>
                </SelectContent>
              </Select>

              {/* Clear filters */}
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
                >
                  <X className="h-4 w-4 mr-1" />
                  {t('reviews.clearFilters')}
                </Button>
              )}
            </div>

            {/* Star Filter Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {starFilterOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={starFilter === option.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStarFilter(option.value)}
                  className={`cursor-pointer ${
                    starFilter === option.value
                      ? 'bg-blue-500 hover:bg-blue-600 text-white border-blue-500'
                      : 'hover:border-blue-400/30 hover:text-blue-400'
                  }`}
                >
                  {option.value !== 'all' && (
                    <Star className="h-3.5 w-3.5 mr-1 fill-current" />
                  )}
                  {t(option.labelKey)}
                </Button>
              ))}
              {/* Results count */}
              <span className="text-sm text-muted-foreground ml-2">
                {filteredReviews.length} {filteredReviews.length === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          </div>
        </AnimatedSection>

        {/* Reviews Content */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-4">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-400 border-t-transparent" />
              <p className="text-sm text-muted-foreground">{t('reviews.loading')}</p>
            </div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Quote className="h-12 w-12 text-muted-foreground/20 mb-4" />
            <p className="text-muted-foreground font-medium">{t('reviews.noReviewsYet')}</p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              {t('reviews.checkBackSoon')}
            </p>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Search className="h-12 w-12 text-muted-foreground/20 mb-4" />
            <p className="text-muted-foreground font-medium">
              {t('reviews.noReviewsFound')}
            </p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              {t('reviews.noReviewsFoundDesc')}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="mt-4 cursor-pointer"
            >
              {t('reviews.clearFilters')}
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredReviews.map((review, index) => (
              <AnimatedSection key={review.id} delay={Math.min(index * 80, 400)}>
                <ReviewCard review={review} />
              </AnimatedSection>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <AnimatedSection>
        <section className="mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-24">
          <Card className="border-blue-400/20 bg-gradient-to-br from-blue-500/5 to-blue-500/10 backdrop-blur-sm">
            <CardContent className="p-8 sm:p-12 text-center">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl mb-4">
                {t('reviews.readyToJoin')}
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                {t('reviews.ctaDescription')}
              </p>
              <Button
                onClick={() => goToGetStartedPricing(currentPath, navigate)}
                size="lg"
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-6 text-base rounded-xl cursor-pointer"
              >
                {t('reviews.startJourney')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </section>
      </AnimatedSection>
    </div>
  );
}
