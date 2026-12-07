import json
import unittest

from bake_music_artwork import CATALOG, artwork_urls, select_urls
from urllib.parse import urlparse
from collections import Counter


class MixedBatchTests(unittest.TestCase):
    def test_batch_has_250_new_unique_images(self):
        urls = select_urls('mixed')
        self.assertEqual(len(urls), 250)
        self.assertEqual(len(set(urls)), 250)
        self.assertFalse(set(urls).intersection(select_urls('pilot')))

    def test_batch_represents_both_providers_equally(self):
        counts = Counter(urlparse(url).hostname for url in select_urls('mixed'))
        self.assertEqual(counts, {'cdn.howwe.ug': 125, 'www.djerycom.ug': 125})

    def test_repeated_selection_is_identical(self):
        self.assertEqual(select_urls('mixed'), select_urls('mixed'))


class PriorityBatchTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pilot = select_urls('pilot')
        cls.mixed = select_urls('mixed')
        cls.priority = select_urls('priority')

    def test_first_500_are_new_and_unique(self):
        urls = self.priority[:500]
        self.assertEqual(len(urls), 500)
        self.assertEqual(len(set(urls)), 500)
        self.assertFalse(set(urls).intersection(self.pilot + self.mixed))

    def test_first_500_cover_school_homepage_and_top_100(self):
        home = json.loads((CATALOG / 'home.json').read_text())
        school = [url for path in (CATALOG / 'freshteacher').rglob('*.json') for url in artwork_urls(json.loads(path.read_text()))]
        high_visibility = school + list(artwork_urls(home))
        protected = set(self.pilot + self.mixed + self.priority[:500])
        self.assertFalse(set(high_visibility) - protected)

    def test_first_500_include_the_most_prolific_unprotected_artist(self):
        artists = json.loads((CATALOG / 'artists-index.json').read_text())
        most_prolific = max(artists, key=lambda artist: artist['trackCount'])
        self.assertEqual(most_prolific['id'], 'therandomsongs-c4cfed578fc464d3')
        self.assertIn(most_prolific['imageUrl'], self.priority[:500])

    def test_repeated_priority_selection_is_identical(self):
        self.assertEqual(self.priority, select_urls('priority'))


if __name__ == '__main__':
    unittest.main()