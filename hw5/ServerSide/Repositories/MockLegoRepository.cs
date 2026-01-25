using ServerSide.Models;

namespace ServerSide.Repositories
{
    public class MockLegoRepository : ILegoRepository
    {
        private readonly List<LegoSet> _legoSets;
        private int _nextId;

        public MockLegoRepository()
        {
            _legoSets = new List<LegoSet>
            {
                new LegoSet { Id = 1, Name = "Star Wars Millennium Falcon", Price = 159.99m },
                new LegoSet { Id = 2, Name = "City Police Station", Price = 89.99m },
                new LegoSet { Id = 3, Name = "Creator Expert Taj Mahal", Price = 369.99m }
            };
            _nextId = 4;
        }

        public List<LegoSet> GetAll()
        {
            return _legoSets;
        }

        public LegoSet Add(LegoSet legoSet)
        {
            legoSet.Id = _nextId++;
            _legoSets.Add(legoSet);
            return legoSet;
        }

        public bool Delete(int id)
        {
            var legoSet = _legoSets.FirstOrDefault(l => l.Id == id);
            if (legoSet == null)
            {
                return false;
            }
            _legoSets.Remove(legoSet);
            return true;
        }
    }
}
