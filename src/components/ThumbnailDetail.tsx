import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, TrendingUp, Calendar, Tag } from 'lucide-react';
import { Button } from './ui/button';

interface ThumbnailDetailProps {
  thumbnail: {
    id: number;
    title?: string;
    category?: string;
    image?: string;
    views?: string;
    ctr?: string;
    description?: string;
  } | undefined;
  onClose?: () => void;
}

export default function ThumbnailDetail({ thumbnail, onClose }: ThumbnailDetailProps) {
  const safeThumbnail = {
    id: thumbnail?.id ?? 0,
    title: thumbnail?.title ?? 'Thumbnail',
    category: thumbnail?.category ?? 'YOUTUBE',
    image: thumbnail?.image ?? 'https://via.placeholder.com/1280x720?text=Thumbnail',
    views: thumbnail?.views ?? '',
    ctr: thumbnail?.ctr ?? '',
    description: thumbnail?.description ?? '',
  };
  const handleClose = () => onClose && onClose();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-gray-900 border border-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <div>
              <h2 className="text-2xl font-bold text-white">{safeThumbnail.title}</h2>
              {safeThumbnail.category && (
                <p className="text-red-500 text-sm font-medium mt-1">{safeThumbnail.category}</p>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8 p-6">
            {/* Thumbnail Image */}
            <div className="space-y-4">
              <div className="aspect-video relative overflow-hidden rounded-lg border border-gray-800">
                <img
                  src={safeThumbnail.image}
                  alt={safeThumbnail.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Performance overlay */}
                {safeThumbnail.views && (
                  <div className="absolute top-4 left-4 bg-black/80 px-3 py-2 rounded">
                    <div className="flex items-center gap-2 text-white text-sm">
                      <Eye className="w-4 h-4" />
                      {safeThumbnail.views} views
                    </div>
                  </div>
                )}

                {safeThumbnail.ctr && (
                  <div className="absolute top-4 right-4 bg-red-600 px-3 py-2 rounded">
                    <div className="flex items-center gap-2 text-white text-sm font-bold">
                      <TrendingUp className="w-4 h-4" />
                      {safeThumbnail.ctr} CTR
                    </div>
                  </div>
                )}
              </div>

              {/* Performance Stats */}
              {(safeThumbnail.views || safeThumbnail.ctr) && (
                <div className="grid grid-cols-2 gap-4">
                  {safeThumbnail.views && (
                    <div className="bg-gray-800 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-red-500">{safeThumbnail.views}</div>
                      <div className="text-sm text-gray-400">Total Views</div>
                    </div>
                  )}
                  {safeThumbnail.ctr && (
                    <div className="bg-gray-800 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-red-500">{safeThumbnail.ctr}</div>
                      <div className="text-sm text-gray-400">Click-Through Rate</div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="space-y-6">
              {safeThumbnail.description && (
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Project Details</h3>
                  <p className="text-gray-300 leading-relaxed">
                    {safeThumbnail.description}
                  </p>
                </div>
              )}

              {/* Project Info */}
              <div className="space-y-4">
                {safeThumbnail.category && (
                  <div className="flex items-center gap-3">
                    <Tag className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="text-white font-medium">Category</p>
                      <p className="text-gray-400 text-sm">{safeThumbnail.category}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-red-500" />
                  <div>
                    <p className="text-white font-medium">Completion Time</p>
                    <p className="text-gray-400 text-sm">24-48 hours</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-red-500" />
                  <div>
                    <p className="text-white font-medium">Performance</p>
                    <p className="text-gray-400 text-sm">Above average CTR for category</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <Button 
                  size="lg" 
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold"
                >
                  Order Similar Design
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}