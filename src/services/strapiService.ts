import axios from 'axios';

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';

const api = axios.create({
  baseURL: `${STRAPI_URL}/api`,
});

export interface Book {
  id: number;
  title: string;
  year: string;
  description: string;
  image: {
    url: string;
    alternativeText?: string;
  };
}

export interface Publication {
  id: number;
  year: string;
  title: string;
  subtitle: string;
  downloadLink: string;
}

export interface Article {
  id: number;
  title: string;
  description: string;
  image: {
    url: string;
    alternativeText?: string;
  };
}

export interface TimelineItem {
  id: number;
  category: string;
  year: string;
  title: string;
  description: string;
}

export const strapiService = {
  async getBooks(): Promise<Book[]> {
    const response = await api.get('/books?populate=*');
    return response.data.data.map((item: any) => ({
      id: item.id,
      ...item.attributes,
      image: item.attributes.image?.data ? {
        url: `${STRAPI_URL}${item.attributes.image.data.attributes.url}`,
        alternativeText: item.attributes.image.data.attributes.alternativeText,
      } : null,
    }));
  },

  async getPublications(): Promise<Publication[]> {
    const response = await api.get('/publications?populate=*');
    return response.data.data.map((item: any) => ({
      id: item.id,
      ...item.attributes,
    }));
  },

  async getArticles(): Promise<Article[]> {
    const response = await api.get('/articles?populate=*');
    return response.data.data.map((item: any) => ({
      id: item.id,
      ...item.attributes,
      image: item.attributes.image?.data ? {
        url: `${STRAPI_URL}${item.attributes.image.data.attributes.url}`,
        alternativeText: item.attributes.image.data.attributes.alternativeText,
      } : null,
    }));
  },

  async getTimelineItems(): Promise<TimelineItem[]> {
    const response = await api.get('/timeline-items?populate=*');
    return response.data.data.map((item: any) => ({
      id: item.id,
      ...item.attributes,
    }));
  },
};
