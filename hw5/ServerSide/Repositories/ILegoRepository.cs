using ServerSide.Models;

namespace ServerSide.Repositories
{
    public interface ILegoRepository
    {
        List<LegoSet> GetAll();
        LegoSet Add(LegoSet legoSet);
        bool Delete(int id);
    }
}
